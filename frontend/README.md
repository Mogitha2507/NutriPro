# Nutrify frontend (React + Vite)

## Setup
1. Start MongoDB, then run `node index.js` in the backend folder.
2. Here: `npm install`, then `npm run dev`, and open http://localhost:5173
3. Optional: copy `.env.example` to `.env` if your API is not on port 3000.

## Folders
`pages` screens, `components` shared parts, `context` login state, `services` API calls and calculations, `assets` CSS.

## Admin pages
In MongoDB set a user's `role` to `admin`, then log in again.

## Date fix needed in the backend
Apply the date fix to `Schema/trackSchema.js` (see below) and restart the backend.

```js
date: {
  type: String,
  default: () => {
    const d = new Date()
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`
  }
}
```
