 # ToyTopia — React + Vite

 ToyTopia is a React application bootstrapped with Vite. It includes Firebase Authentication, protected routes, and a small set of pages/components to manage and view toy listings. TailwindCSS + DaisyUI are used for styling and AOS/Swiper for animations/carousels.

 This README explains how to configure environment variables (Firebase), run the project locally, and deploy (Firebase Hosting). A starter `.env.example` has been added to the repository.

 ## Quick overview

 - Framework: React (Vite)
 - Styling: TailwindCSS + DaisyUI
 - Auth: Firebase Authentication (email/password + Google)
 - Hosting (optional): Firebase Hosting (firebase.json included)

 ## Prerequisites

 - Node.js (recommended 16.x or 18.x)
 - npm (comes with Node) or yarn
 - Firebase CLI (optional, for deployment): `npm install -g firebase-tools`

 ## Environment variables

 This project expects Firebase configuration values to be provided as Vite environment variables with the `VITE_` prefix. A `.env.example` file is included at the project root with the required keys:

 - VITE_FIREBASE_API_KEY
 - VITE_FIREBASE_AUTH_DOMAIN
 - VITE_FIREBASE_PROJECT_ID
 - VITE_FIREBASE_STORAGE_BUCKET
 - VITE_FIREBASE_MESSAGING_SENDER_ID
 - VITE_FIREBASE_APP_ID

 Recommended: create a file named `.env.local` in the project root (same folder as `package.json`) and copy values from your Firebase console. Example (do NOT commit `.env.local` to version control):

 ```
 VITE_FIREBASE_API_KEY="your-api-key"
 VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
 VITE_FIREBASE_PROJECT_ID="your-project-id"
 VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
 VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
 VITE_FIREBASE_APP_ID="your-app-id"
 ```

 Alternative (PowerShell): you can set persistent environment variables with `setx` (opens a new shell to take effect). For example:

 ```
 setx VITE_FIREBASE_API_KEY "your-api-key"
 ```

 Note: using `setx` writes to the user environment and requires reopening the terminal for the new values to be visible.

 ## Install dependencies

 From the project root, install dependencies:

 ```
 npm install
 ```

 or with yarn:

 ```
 yarn
 ```

 ## Run locally (development)

 Start the Vite dev server:

 ```
 npm run dev
 ```

 The app will typically be available at http://localhost:5173 (Vite will print the exact URL).

 ## Build for production

 Create an optimized build:

 ```
 npm run build
 ```

 Preview the production build locally:

 ```
 npm run preview
 ```

 ## Firebase configuration

 This repo contains `Firebase.config.js` (or `src/Firebase.config.js`) where the app reads `import.meta.env` variables and initializes Firebase. Ensure your `.env.local` or environment variables match the keys referenced there.

 If you plan to use Firebase Hosting, make sure your Firebase project is initialized in this folder (look for `firebase.json` already present). To deploy:

 1. Login: `firebase login`
 2. Initialize or check project: `firebase use --add` (if needed)
 3. Deploy: `firebase deploy --only hosting`

 ## Notes & troubleshooting

 - If `import.meta.env.VITE_FIREBASE_*` values are undefined in the browser, double-check that your `.env.local` uses the `VITE_` prefix and that you restarted the dev server after adding the file.
 - On Windows, using PowerShell and `.env.local` is the simplest approach. Avoid committing secrets to version control.
 - If you see Firebase initialization errors, verify the values in the Firebase Console (Project Settings → SDK config).

 ## Project structure (important files)

 - `src/` — React source files
 - `src/components/` — shared components (Navbar, Footer, PrivateRoute)
 - `src/Pages/` — route pages (Home, Login, Register, CommunityCorner, etc.)
 - `src/main.jsx` — app entry
 - `Firebase.config.js` — Firebase initialization (reads `import.meta.env`)
 - `firebase.json` — Firebase Hosting config (if deploying)
 - `.env.example` — example env file with required Vite keys

 ## Final tips

 - Keep `.env.local` out of version control.
 - After changing environment variables, restart the dev server.
 - For CI/CD, set environment variables in your pipeline (Netlify, Vercel, or GitHub Actions) using the `VITE_` names.

 If you'd like, I can also add a short section showing where `Firebase.config.js` reads `import.meta.env` values and validate that the `.env.example` keys match the code. Would you like me to do that?
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
