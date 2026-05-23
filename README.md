
# YouTube Clone (React)

A beginner-friendly YouTube-like frontend built with React and Redux Toolkit. This project demonstrates fetching YouTube data, search suggestions, a watch page, live chat demo, and basic state management.

---

**Tech Stack**
- **Frontend:** React 19, Create React App (`react-scripts`)
- **State:** Redux Toolkit, React-Redux
- **Styling:** Tailwind CSS + PostCSS
- **Testing:** React Testing Library

---

**Folder Structure**

Root

- src/
	- components/ - UI components (Header, Sidebar, VideoCard, WatchPage, etc.)
	- utils/ - app slices, helpers, and constants
	- App.js, index.js - app bootstrap

See the code in the repository for exact component files.

---

## Getting Started (Beginner-friendly)

Prerequisites

- Node.js (16+) and npm installed. Verify with:

```bash
node --version
npm --version
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm start
```

Build for production

```bash
npm run build
```

Run tests

```bash
npm test
```

---

## Environment Variables

This project currently contains a hard-coded API key in `src/utils/constants.js`. For production or sharing, move keys to a `.env` file at the project root and reference them with `process.env`.

Create a `.env` file with these example variables:

```env
REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key_here
REACT_APP_CORS_PROXY=https://corsproxy.io/?
```

How to use them

1. Replace the hard-coded `API_KEY` in `src/utils/constants.js` with `process.env.REACT_APP_YOUTUBE_API_KEY`.

Example replacement snippet (in `src/utils/constants.js`):

```js
export const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

export const YOUTUBE_VIDEO_API =
	`https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=IN&key=${API_KEY}`;

export const YOUTUBE_SEARCH_API =
	`${process.env.REACT_APP_CORS_PROXY}https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=`;
```

Notes

- Never commit `.env` with real API keys to public repositories. Use a secrets manager for production.
- The current project uses `corsproxy.io` to bypass search suggestion CORS; consider building a proper backend proxy for production.

---

## API Endpoints Used

- Videos (most popular):

	- Pattern: `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=IN&key=<API_KEY>`
	- Used in: `src/utils/constants.js`

- Search suggestions (YouTube suggest via Google):

	- Pattern (proxied): `https://corsproxy.io/?https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=<query>`
	- Notes: This is proxied to bypass CORS; results are used to show suggestion dropdowns.

---

## How the App Works (high level)

- On load the app fetches popular videos using the YouTube Videos API.
- Typing in the search box queries the suggest API (proxied) to show suggestions.
- Clicking a result navigates to `WatchPage` where details and comments (if implemented) appear.
- `LiveChat` and other demo components are provided to show component composition and Redux state usage.

---

## Replacing the Hard-coded API Key (Recommended)

1. Create `.env` with `REACT_APP_YOUTUBE_API_KEY` as shown above.
2. Update `src/utils/constants.js` to read `process.env.REACT_APP_YOUTUBE_API_KEY` instead of the literal string.
3. Restart the dev server so CRA picks up `.env` changes.

---

## Project Tips & Next Steps

- Replace `corsproxy.io` with a small backend proxy to avoid rate limits and CORS issues.
- Move API keys to environment variables and/or secrets management.
- Add unit/integration tests for components that fetch data (mock the API responses).
- Add error handling and loading states where needed.

---

## Where to look in the code

- Components: [src/components](src/components)
- Utilities: [src/utils](src/utils)
- Main entry: [src/index.js](src/index.js)

