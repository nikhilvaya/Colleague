import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { sendReviewNotificationEmail } from './server/smtpMailer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REVIEWS_TXT_PATH = path.resolve(__dirname, 'public', 'reviews.txt');

function sanitizeField(value) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\|/g, '/')
    .trim();
}

function parseReviewsTxt(raw) {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const parts = line.split('|').map((part) => part.trim());
      if (parts.length < 7) return null;
      const [id, date, customerName, productId, productName, ratingStr, ...rest] = parts;
      const rating = Math.min(5, Math.max(1, Number(ratingStr) || 5));
      return {
        id,
        date,
        customerName,
        productId,
        productName,
        rating,
        comment: rest.join(' / '),
      };
    })
    .filter(Boolean);
}

function formatTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

function attachReviewsMiddleware(middlewares, env) {
  middlewares.use('/api/reviews', (req, res, next) => {
    if (req.method === 'GET') {
      try {
        const raw = fs.existsSync(REVIEWS_TXT_PATH)
          ? fs.readFileSync(REVIEWS_TXT_PATH, 'utf8')
          : '';
        const reviews = parseReviewsTxt(raw);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ reviews, persistedToFile: true }));
      } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: err.message || 'Failed to read reviews.txt' }));
      }
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > 32_768) req.destroy();
      });
      req.on('end', async () => {
        try {
          const payload = JSON.parse(body || '{}');
          const customerName = sanitizeField(payload.customerName).slice(0, 60);
          const comment = sanitizeField(payload.comment).slice(0, 600);
          const productId = sanitizeField(payload.productId || 'general') || 'general';
          const productName =
            sanitizeField(payload.productName || 'Overall Shopping Experience') ||
            'Overall Shopping Experience';
          const rating = Math.min(5, Math.max(1, Math.round(Number(payload.rating) || 5)));

          if (!customerName || !comment) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Customer name and review comment are required.' }));
            return;
          }

          const review = {
            id: `rev-${Date.now()}`,
            date: formatTimestamp(),
            customerName,
            productId,
            productName,
            rating,
            comment,
          };

          const line = `${review.id} | ${review.date} | ${review.customerName} | ${review.productId} | ${review.productName} | ${review.rating} | ${review.comment}\n`;
          fs.mkdirSync(path.dirname(REVIEWS_TXT_PATH), { recursive: true });
          fs.appendFileSync(REVIEWS_TXT_PATH, line, 'utf8');

          const distReviewsPath = path.resolve(__dirname, 'dist', 'reviews.txt');
          if (fs.existsSync(path.dirname(distReviewsPath))) {
            fs.appendFileSync(distReviewsPath, line, 'utf8');
          }

          let emailNotification = { sent: false, skipped: true };
          try {
            emailNotification = await sendReviewNotificationEmail({ review, env });
          } catch (mailErr) {
            console.warn('[SMTP] Review notification failed:', mailErr?.message || mailErr);
            emailNotification = {
              sent: false,
              skipped: false,
              error: mailErr?.message || 'SMTP send failed',
            };
          }

          res.statusCode = 201;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: true,
              review,
              persistedToFile: true,
              emailNotification,
            })
          );
        } catch (err) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message || 'Invalid review payload' }));
        }
      });
      return;
    }

    next();
  });
}

function shoppingReviewsTxtPlugin(env) {
  return {
    name: 'shopping-reviews-txt-plugin',
    configureServer(server) {
      attachReviewsMiddleware(server.middlewares, env);
    },
    configurePreviewServer(server) {
      attachReviewsMiddleware(server.middlewares, env);
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) return;
      const html = fs.readFileSync(indexHtml, 'utf8');
      const shoppingDir = path.join(distDir, 'shopping');
      const shoppingHtml = html.replace(
        /<title>[\s\S]*?<\/title>/,
        '<title>Shopping</title>'
      );
      fs.mkdirSync(shoppingDir, { recursive: true });
      fs.writeFileSync(path.join(shoppingDir, 'index.html'), shoppingHtml, 'utf8');
      fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf8');
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');
  return {
    plugins: [react(), shoppingReviewsTxtPlugin(env)],
    base: '/',
  };
});
