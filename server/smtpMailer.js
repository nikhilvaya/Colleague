import net from 'node:net';
import tls from 'node:tls';

function stripHeaderNewlines(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function encodeUtf8Subject(subject) {
  const clean = stripHeaderNewlines(subject);
  return `=?UTF-8?B?${Buffer.from(clean, 'utf8').toString('base64')}?=`;
}

function dotStuffBody(text) {
  return String(text ?? '')
    .replace(/\r?\n/g, '\r\n')
    .replace(/(^|\r\n)\./g, '$1..');
}

function createLineReader(socket) {
  let buffer = '';
  const pending = [];
  let lineLines = [];

  const flushError = (err) => {
    while (pending.length) {
      pending.shift().reject(err);
    }
  };

  socket.on('data', (chunk) => {
    buffer += chunk.toString('utf8');
    let idx;
    while ((idx = buffer.indexOf('\n')) !== -1) {
      const rawLine = buffer.slice(0, idx).replace(/\r$/, '');
      buffer = buffer.slice(idx + 1);
      lineLines.push(rawLine);

      // SMTP final response line has a space after the 3-digit status code
      if (/^\d{3} /.test(rawLine)) {
        const code = Number(rawLine.slice(0, 3));
        const message = lineLines.join('\n');
        lineLines = [];
        const waiter = pending.shift();
        if (waiter) waiter.resolve({ code, message });
      }
    }
  });

  socket.on('error', flushError);
  socket.on('close', () => {
    flushError(new Error('SMTP connection closed unexpectedly'));
  });

  return {
    nextResponse() {
      return new Promise((resolve, reject) => {
        pending.push({ resolve, reject });
      });
    },
  };
}

async function sendCommand(socket, reader, command, expectedCodes) {
  if (command !== null) {
    socket.write(`${command}\r\n`, 'utf8');
  }
  const res = await reader.nextResponse();
  if (!expectedCodes.includes(res.code)) {
    throw new Error(`SMTP error (${res.code}): ${res.message}`);
  }
  return res;
}

function upgradeToTls(rawSocket, host) {
  return new Promise((resolve, reject) => {
    const tlsSocket = tls.connect(
      { socket: rawSocket, servername: host },
      () => resolve(tlsSocket)
    );
    tlsSocket.once('error', reject);
  });
}

function connectSocket(host, port) {
  return new Promise((resolve, reject) => {
    const useImplicitTls = port === 465;
    const socket = useImplicitTls
      ? tls.connect({ host, port, servername: host }, () => resolve({ socket, isTls: true }))
      : net.connect({ host, port }, () => resolve({ socket, isTls: false }));
    socket.setTimeout(12_000, () => {
      socket.destroy(new Error('SMTP connection timed out'));
    });
    socket.once('error', reject);
  });
}

/**
 * Sends a plain-text email via SMTP (Gmail port 465 TLS or 587 STARTTLS).
 */
export async function sendSmtpMail({ host, port, user, pass, to, subject, text }) {
  const smtpHost = stripHeaderNewlines(host || 'smtp.gmail.com');
  const smtpPort = Number(port) || 465;
  const smtpUser = stripHeaderNewlines(user);
  const smtpPass = String(pass ?? '').replace(/[\r\n]+/g, '');
  const recipients = stripHeaderNewlines(to || smtpUser)
    .split(',')
    .map((addr) => addr.trim())
    .filter(Boolean);

  if (!smtpUser || !smtpPass || recipients.length === 0) {
    return {
      sent: false,
      skipped: true,
      reason: 'SMTP_USER / SMTP_PASS not configured',
    };
  }

  let { socket, isTls } = await connectSocket(smtpHost, smtpPort);
  let reader = createLineReader(socket);

  try {
    // 220 Greeting
    await sendCommand(socket, reader, null, [220]);
    await sendCommand(socket, reader, 'EHLO rhumbverse.local', [250]);

    if (!isTls) {
      await sendCommand(socket, reader, 'STARTTLS', [220]);
      socket.removeAllListeners('data');
      socket.removeAllListeners('error');
      socket.removeAllListeners('close');
      socket = await upgradeToTls(socket, smtpHost);
      socket.setTimeout(12_000, () => {
        socket.destroy(new Error('SMTP TLS connection timed out'));
      });
      reader = createLineReader(socket);
      await sendCommand(socket, reader, 'EHLO rhumbverse.local', [250]);
    }

    await sendCommand(socket, reader, 'AUTH LOGIN', [334]);
    await sendCommand(
      socket,
      reader,
      Buffer.from(smtpUser, 'utf8').toString('base64'),
      [334]
    );
    await sendCommand(
      socket,
      reader,
      Buffer.from(smtpPass, 'utf8').toString('base64'),
      [235]
    );

    await sendCommand(socket, reader, `MAIL FROM:<${smtpUser}>`, [250]);
    for (const rcpt of recipients) {
      await sendCommand(socket, reader, `RCPT TO:<${rcpt}>`, [250, 251]);
    }
    await sendCommand(socket, reader, 'DATA', [354]);

    const mimeMessage = [
      `From: "Bloom & Rose Boutique" <${smtpUser}>`,
      `To: ${recipients.map((rcpt) => `<${rcpt}>`).join(', ')}`,
      `Subject: ${encodeUtf8Subject(subject)}`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
      '',
      dotStuffBody(text),
      '.',
    ].join('\r\n');

    await sendCommand(socket, reader, mimeMessage, [250]);
    await sendCommand(socket, reader, 'QUIT', [221]).catch(() => {});

    return { sent: true, skipped: false };
  } finally {
    if (!socket.destroyed) socket.end();
  }
}

export async function sendReviewNotificationEmail({ review, env }) {
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  const subject = `New Shopping Review (${review.rating}/5 ★) from ${review.customerName}`;
  const text = [
    'You received a new customer review on /shopping!',
    '',
    `Customer : ${review.customerName}`,
    `Product  : ${review.productName}`,
    `Rating   : ${stars} (${review.rating}/5)`,
    `Date     : ${review.date}`,
    '',
    'Comment:',
    review.comment,
    '',
    `Review ID: ${review.id}`,
  ].join('\n');

  return sendSmtpMail({
    host: env.SMTP_HOST || 'smtp.gmail.com',
    port: env.SMTP_PORT || 465,
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
    to: env.NOTIFY_EMAIL || env.SMTP_USER,
    subject,
    text,
  });
}
