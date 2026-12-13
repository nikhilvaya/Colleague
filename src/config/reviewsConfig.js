// Production Google Apps Script Web App URL (writes reviews.txt in Google Drive & sends email).
// Set via VITE_REVIEWS_SCRIPT_URL in .env / CI, or paste the deployed .../exec URL below.
const DEFAULT_REVIEWS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzv7YHzbBBkg04bASNMpNfzVeSm57zBwMsVVorNoloz11Ic8KKnuhFzBSGSiyywHyJF/exec';

export const REVIEWS_SCRIPT_URL = (
  import.meta.env.VITE_REVIEWS_SCRIPT_URL || DEFAULT_REVIEWS_SCRIPT_URL
).trim();
