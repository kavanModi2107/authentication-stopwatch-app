# ⏱️ ChronoAuth — Authentication-Based Stopwatch Timer

A full-stack MERN application where users register, log in, and access a personal, persistent stopwatch dashboard. Built with security, accuracy, and a polished UI as the top priorities.

![Node](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-black?logo=jsonwebtokens)

---

## ✨ Features

- 🔐 **Secure authentication** — bcrypt-hashed passwords, JWT stored in an httpOnly cookie (never localStorage)
- ⏱️ **Drift-free stopwatch** — timestamp-based timing (not naive counters), accurate to the millisecond, with Start / Stop / Resume / Reset
- 🛡️ **Protected routes** — `/dashboard` redirects to `/login` automatically if the JWT is missing or invalid
- 💾 **Persistent stats** — total stopwatch usage time and last login are saved to MongoDB Atlas per user
- 🎨 **Polished UI** — glassmorphism cards, dark mode, smooth animations, fully responsive
- 🍞 **Toast notifications**, password visibility toggle, "Remember Me", loading spinners
- 🚦 **Rate limiting**, Helmet security headers, centralized error handling, server-side input validation

---

## 🧱 Tech Stack

| Layer          | Technology                                                        |
| -------------- | ------------------------------------------------------------------ |
| Frontend       | React 18 (Vite), React Router DOM, Tailwind CSS, Axios, React Hot Toast, React Icons |
| Backend        | Node.js, Express.js                                               |
| Database       | MongoDB Atlas + Mongoose                                          |
| Authentication | JWT + bcryptjs, httpOnly cookies                                  |
| Security       | Helmet, express-rate-limit, cookie-parser, validator              |

---

## 📁 Folder Structure

```
Stopwatch-App/
├── client/                        # React frontend (Vite)
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/            # Navbar, Footer, Stopwatch, ProtectedRoute, etc.
│   │   ├── pages/                 # LandingPage, Login, Signup, Dashboard, NotFound
│   │   ├── context/                # AuthContext (global auth state)
│   │   ├── hooks/                  # useAuth, useStopwatch
│   │   ├── services/               # api.js (axios), authService.js
│   │   ├── styles/                 # index.css (Tailwind + glassmorphism)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── .env.example
│
├── server/                        # Express backend
│   ├── config/
│   │   └── db.js                  # MongoDB Atlas connection
│   ├── controllers/
│   │   └── authController.js      # register, login, logout, profile, stopwatch-time
│   ├── middleware/
│   │   ├── auth.js                # JWT verification middleware
│   │   └── errorHandler.js        # Centralized error handler
│   ├── models/
│   │   └── User.js                # Mongoose schema + bcrypt hook
│   ├── routes/
│   │   └── authRoutes.js
│   ├── utils/
│   │   ├── errorResponse.js
│   │   ├── generateToken.js
│   │   └── validators.js
│   ├── app.js                     # Express app + middleware wiring
│   ├── server.js                  # Entry point
│   ├── package.json
│   └── .env.example
│
├── package.json                   # Root — runs both apps together via `npm run dev`
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint                   | Access  | Description                          |
| ------ | --------------------------- | ------- | ------------------------------------- |
| POST   | `/api/auth/register`        | Public  | Create a new account                  |
| POST   | `/api/auth/login`           | Public  | Authenticate and receive a JWT cookie |
| GET    | `/api/auth/profile`         | Private | Get the logged-in user's profile      |
| POST   | `/api/auth/logout`          | Private | Clear the JWT cookie                  |
| POST   | `/api/auth/stopwatch-time`  | Private | Persist accumulated stopwatch time    |
| GET    | `/api/health`               | Public  | Server health check                   |

---

## 🍃 MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a user with a username/password.
3. Under **Network Access**, add your IP (or `0.0.0.0/0` for development/deployment convenience).
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/stopwatch-app?retryWrites=true&w=majority
   ```
5. Paste this into `server/.env` as `MONGO_URI`.

---

## 🚀 Installation & Running Locally

### 1. Clone and install
```bash
git clone <your-repo-url>
cd Stopwatch-App

# Install dependencies for both client and server
npm run install:all
```

### 2. Configure environment variables

**server/.env** (copy from `server/.env.example`):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/stopwatch-app?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d
COOKIE_EXPIRES_IN_DAYS=7
CLIENT_URL=http://localhost:5173
```

**client/.env** (copy from `client/.env.example`):
```env
VITE_API_URL=http://localhost:5000/api
```

> Generate a strong JWT secret with: `openssl rand -base64 64`

### 3. Run both apps together
```bash
npm run dev
```
This starts the backend on `http://localhost:5000` and the frontend on `http://localhost:5173` simultaneously.

Or run them separately in two terminals:
```bash
npm run dev:server
npm run dev:client
```

---

## 🧪 How to Test

1. Visit `http://localhost:5173` — you should see the landing page.
2. Click **Sign Up**, create an account — you should land on `/dashboard` immediately.
3. Click **Start** on the stopwatch, wait a few seconds, click **Stop**, then **Resume** — the timer should continue from where it paused, not reset.
4. Click your profile avatar → **Logout** — you should be redirected to the landing page.
5. Try visiting `http://localhost:5173/dashboard` directly while logged out — you should be redirected to `/login`.
6. Log back in — your **Total time tracked** stat should reflect your earlier stopwatch session.

Quick API check:
```bash
curl http://localhost:5000/api/health
# {"success":true,"message":"Server is healthy 🚀"}
```

---

## 📤 Uploading to GitHub

```bash
cd Stopwatch-App
git init
git add .
git commit -m "Initial commit: Authentication-based stopwatch app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

> `.gitignore` already excludes `node_modules/` and all `.env` files — double-check `git status` before your first commit to make sure no secrets are staged.

---

## ☁️ Deployment

### Backend → Render

1. Push your code to GitHub.
2. Go to [render.com](https://render.com) → **New → Web Service** → connect your repo.
3. Set:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables in Render's dashboard (same keys as `server/.env`), using your production `CLIENT_URL` (your Vercel domain, set after the next step).
5. Deploy. Note the resulting URL, e.g. `https://chronoauth-api.onrender.com`.

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo.
2. Set:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add environment variable:
   - `VITE_API_URL=https://chronoauth-api.onrender.com/api`
4. Deploy. Note your frontend URL, e.g. `https://chronoauth.vercel.app`.
5. Go back to Render and update `CLIENT_URL` to this Vercel URL, then redeploy the backend so CORS allows it.

> Because the JWT is stored in a `secure` + `sameSite=none` cookie in production, both the frontend and backend **must** be served over HTTPS — Vercel and Render both provide this by default.

---

## 🔒 Security Notes

- Passwords are hashed with bcrypt (10 salt rounds) — never stored or transmitted in plain text.
- JWTs live in httpOnly cookies, inaccessible to client-side JavaScript (mitigates XSS token theft).
- `express-rate-limit` throttles both general API traffic and auth endpoints specifically, to blunt brute-force attempts.
- `helmet` sets secure HTTP headers by default.
- All inputs are validated server-side regardless of client-side checks.

---

## 📄 License

This project was built for educational/internship purposes. Free to use and modify.
