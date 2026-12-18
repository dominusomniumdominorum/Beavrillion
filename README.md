# Beavrillion — Beaver Country Day School Daily Challenge 🦫

A fully functional, ready-to-deploy **GitHub Pages** trivia web app inspired by Krillion, themed completely for **Beaver Country Day School** (Blue & White, Chestnut Hill, MA).

## Features
- **Automatic Daily Refreshes:** Every day at midnight local time, a deterministic seeded shuffle serves the exact same 5 BCD trivia questions to everyone.
- **Midnight Countdown & Streaks:** Saves your streak, average score, and daily completion in `localStorage`.
- **Shareable Emoji Score Cards:** One-click copy for group chats (`🟦🟦🟦⬜🟦`).
- **Lodge Party (Renamed Puffer Party):** Create or join a room code for a fast 5-round party challenge.

## How to Put This on GitHub in 2 Minutes
1. Unzip `beavrillion-github.zip`.
2. Create a new repository on GitHub (e.g., `beavrillion`).
3. Upload all 4 files inside (`index.html`, `style.css`, `questions.js`, `app.js`, and `README.md`) to the root of the repo.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
6. Your live site will be ready at `https://<your-username>.github.io/beavrillion/`.

## How to Add More BCD Questions
Open `questions.js` and add new objects to the `BCD_QUESTIONS` array!

## Optional: Real-Time Multiplayer for Lodge Party
Right now, Lodge Party works instantly with zero backend on GitHub Pages. If you want live cross-device syncing later, you can drop in Firebase Realtime Database inside `app.js`.
