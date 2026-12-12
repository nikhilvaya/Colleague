# Happy Birthday My Tomato 🍅🎂

A birthday celebration website built for **My Tomato / Gatudi / Boss Girl / Sona Ni Khan**.

## Adding Your Edited Birthday Videos Permanently

1. Place your edited video files (`.mp4`, `.mov`, or `.webm`) inside `public/videos/`, for example:
   - `public/videos/birthday-edit-1.mp4`
2. Open `src/data/birthdayData.js` and add each video to `PRELOADED_VIDEOS`:
   ```js
   export const PRELOADED_VIDEOS = [
     {
       id: 'edit-1',
       title: 'My Tomato Birthday Edit 🍅✨',
       caption: 'Made with all our favorite moments & love',
       tag: 'Main Birthday Edit',
       src: '/videos/birthday-edit-1.mp4',
     },
   ];
   ```
3. You can also preview videos directly in the browser using the **Attach Edited Video** button in the **Our Birthday Reels & Edits** section.

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — build for production (`dist/`)
- `npm run lint` — run ESLint

