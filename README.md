# PopX — React Onboarding UI

A pixel-perfect mobile onboarding app built with React JS, based on the PopX Adobe XD design.

## 🚀 Live Demo

> Add your Vercel / Netlify URL here after deploying.

## 📁 Project Structure

```
src/
├── components/
│   └── CameraIcon.js          # Reusable SVG icon
├── pages/
│   ├── WelcomePage.js         # Screen 1 — Landing
│   ├── WelcomePage.css
│   ├── CreateAccountPage.js   # Screen 2 — Registration form
│   ├── CreateAccountPage.css
│   ├── LoginPage.js           # Screen 3 — Sign in
│   ├── LoginPage.css
│   ├── AccountSettingsPage.js # Screen 4 — Profile view
│   └── AccountSettingsPage.css
├── styles/
│   └── global.css             # Design tokens, resets, shared components
├── App.js                     # Root: navigation state machine
└── index.js                   # Entry point
```

## 🖥 Screens

| # | Page | Route key |
|---|------|-----------|
| 1 | Welcome | `welcome` |
| 2 | Create Account | `create-account` |
| 3 | Login | `login` |
| 4 | Account Settings | `account-settings` |

## ✅ Design Notes

- **Mobile frame**: 390 × 844 px, centered on desktop with drop shadow; full-width on ≤ 430 px viewports.
- **Font**: Poppins (loaded from Google Fonts in `public/index.html`).
- **Primary color**: `#6C25FF` — used for buttons, labels, radio selections.
- **Navigation**: lightweight `useState` state machine in `App.js` — no external router needed.
- **Form data**: lifted to `App` and passed as `userData` prop to Account Settings after sign-up or login.
- **Transitions**: CSS `pageFadeIn` keyframe on every page mount.

## 🛠 Getting Started

```bash
# Install dependencies
npm install

# Run in development
npm start

# Build for production
npm run build
```

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Framework: **Create React App** (auto-detected).
4. Click **Deploy** — done!

## ☁️ Deploy to Netlify

1. Push this repo to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**.
3. Build command: `npm run build`
4. Publish directory: `build`
5. Click **Deploy site**.

## 📄 License

MIT
