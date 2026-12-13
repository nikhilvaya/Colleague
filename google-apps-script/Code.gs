/**
 * Google Apps Script Web App for Gatudii Boutique (/shopping)
 *
 * - Stores every customer review in a real `reviews.txt` file inside Google Drive
 *   (folder: "Gatudii Boutique" -> file: "reviews.txt")
 * - Sends an email notification via Gmail on every new review
 * - Accepts CORS-friendly POST requests with Content-Type: text/plain;charset=utf-8
 */

var NOTIFY_EMAIL = 'nikhil.vaya@rhumbverse.com';
var DRIVE_FOLDER_NAME = 'Gatudii Boutique';
var DRIVE_FILE_NAME = 'reviews.txt';
var TIMEZONE = 'Asia/Kolkata';

function getOrCreateReviewsFile_() {
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  var folder = folders.hasNext()
    ? folders.next()
    : DriveApp.createFolder(DRIVE_FOLDER_NAME);

  var files = folder.getFilesByName(DRIVE_FILE_NAME);
  if (files.hasNext()) {
    return files.next();
  }

  return folder.createFile(DRIVE_FILE_NAME, '', MimeType.PLAIN_TEXT);
}

function sanitizeField_(value, maxLength) {
  return String(value || '')
    .replace(/[\r\n|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function parseReviewsTxt_(raw) {
  var lines = String(raw || '').split(/\r?\n/);
  var reviews = [];

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line || line.charAt(0) === '#') continue;

    var parts = line.split('|');
    if (parts.length < 7) continue;

    var id = parts[0].trim();
    var date = parts[1].trim();
    var customerName = parts[2].trim();
    var productId = parts[3].trim();
    var productName = parts[4].trim();
    var ratingNum = Number(parts[5].trim()) || 5;
    var rating = Math.min(5, Math.max(1, ratingNum));
    var comment = parts.slice(6).join(' / ').trim();

    reviews.push({
      id: id,
      date: date,
      customerName: customerName,
      productId: productId,
      productName: productName,
      rating: rating,
      comment: comment,
    });
  }

  return reviews;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  try {
    var file = getOrCreateReviewsFile_();
    var raw = file.getBlob().getDataAsString('UTF-8');
    var reviews = parseReviewsTxt_(raw);
    return jsonResponse_({
      ok: true,
      reviews: reviews,
      persistedToFile: true,
      storage: 'google-drive-txt',
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var bodyText =
      e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var body = JSON.parse(bodyText);

    var customerName = sanitizeField_(body.customerName, 60);
    var productId = sanitizeField_(body.productId || 'general', 60) || 'general';
    var productName =
      sanitizeField_(body.productName || 'Overall Shopping Experience', 90) ||
      'Overall Shopping Experience';
    var rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    var comment = sanitizeField_(body.comment, 500);

    if (!customerName || !comment) {
      return jsonResponse_({
        ok: false,
        error: 'Name and review comment are required.',
      });
    }

    var now = new Date();
    var review = {
      id: 'rev-' + now.getTime(),
      date: Utilities.formatDate(now, TIMEZONE, 'yyyy-MM-dd HH:mm'),
      customerName: customerName,
      productId: productId,
      productName: productName,
      rating: rating,
      comment: comment,
    };

    var line =
      [
        review.id,
        review.date,
        review.customerName,
        review.productId,
        review.productName,
        review.rating,
        review.comment,
      ].join(' | ') + '\n';

    var file = getOrCreateReviewsFile_();
    var existing = file.getBlob().getDataAsString('UTF-8');
    if (existing && existing.charAt(existing.length - 1) !== '\n') {
      existing += '\n';
    }
    file.setContent(existing + line);

    var emailNotification = { sent: false };
    try {
      var stars =
        new Array(review.rating + 1).join('★') +
        new Array(6 - review.rating).join('☆');
      var subject =
        'New Shopping Review (' +
        review.rating +
        '/5 ★) from ' +
        review.customerName;
      var emailBody = [
        'You received a new customer review on https://rhumbverse.com/shopping!',
        '',
        'Customer : ' + review.customerName,
        'Product  : ' + review.productName,
        'Rating   : ' + stars + ' (' + review.rating + '/5)',
        'Date     : ' + review.date,
        '',
        'Comment:',
        review.comment,
        '',
        'Saved to Google Drive: ' + DRIVE_FOLDER_NAME + '/' + DRIVE_FILE_NAME,
        'Review ID: ' + review.id,
      ].join('\n');

      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: subject,
        body: emailBody,
      });
      emailNotification = { sent: true };
    } catch (mailErr) {
      emailNotification = {
        sent: false,
        error: mailErr && mailErr.message ? mailErr.message : String(mailErr),
      };
    }

    return jsonResponse_({
      ok: true,
      review: review,
      persistedToFile: true,
      storage: 'google-drive-txt',
      emailNotification: emailNotification,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}
