# HappyMart — Tanzania's Multi-Vendor E-Commerce Marketplace

A full-stack MERN marketplace where independent sellers register, create shops, upload products and receive customer orders.

---

## Table of Contents
1. [Technology Stack](#technology-stack)
2. [Project Structure](#project-structure)
3. [Local Development Setup](#local-development-setup)
4. [Environment Variables](#environment-variables)
5. [Running the Application](#running-the-application)
6. [Admin Account Setup](#admin-account-setup)
7. [API Reference](#api-reference)
8. [Deploying to Production](#deploying-to-production)
9. [Troubleshooting](#troubleshooting)

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, React Router v6, Leaflet |
| Backend | Node.js, Express 4 |
| Database | MongoDB Atlas (Mongoose 8) |
| Images | Cloudinary |
| Auth | JWT + bcryptjs |
| Maps | Leaflet + OpenStreetMap (no API key needed) |
| Deploy (backend) | Render |
| Deploy (frontend) | Vercel |

---

## Project Structure

```
Happywebsite/
├── Backend/                  ← Node.js / Express API
│   ├── Config/               ← DB and Cloudinary setup
│   ├── Controller/           ← Route handlers
│   ├── middleware/           ← Auth, error handling
│   ├── Models/               ← Mongoose schemas
│   ├── Routes/               ← API route definitions
│   ├── utils/                ← Admin seed script
│   ├── .env.example          ← Template (copy → .env)
│   ├── package.json
│   └── Server.js             ← Express app entry point
│
├── frontend/                 ← React / Vite app
│   ├── src/
│   │   ├── components/       ← Navbar, ProductCard, etc.
│   │   ├── context/          ← AuthContext, CartContext
│   │   ├── pages/            ← All pages by role
│   │   ├── services/api.js   ← All backend calls
│   │   └── utils/            ← Currency, Tanzania helpers
│   ├── .env.example          ← Template (copy → .env)
│   ├── vercel.json           ← Vercel SPA routing config
│   ├── vite.config.js
│   └── package.json
│
├── render.yaml               ← Render deploy config
├── .gitignore
└── README.md
```

---

## Local Development Setup

### Prerequisites
- Node.js 18 or later: https://nodejs.org
- MongoDB Atlas free account: https://cloud.mongodb.com
- Cloudinary free account: https://cloudinary.com

### 1 — Install dependencies

```powershell
# Backend
cd "C:\Users\hp omen\Desktop\Happywebsite\Backend"
npm install

# Frontend
cd "C:\Users\hp omen\Desktop\Happywebsite\frontend"
npm install
```

### 2 — Create environment files

```powershell
# Backend
copy "C:\Users\hp omen\Desktop\Happywebsite\Backend\.env.example" `
     "C:\Users\hp omen\Desktop\Happywebsite\Backend\.env"

# Frontend
copy "C:\Users\hp omen\Desktop\Happywebsite\frontend\.env.example" `
     "C:\Users\hp omen\Desktop\Happywebsite\frontend\.env"
```

Then open each `.env` file and fill in your real credentials.

---

## Environment Variables

### Backend — `Backend/.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URL` | ✅ | MongoDB Atlas `mongodb+srv://` connection string |
| `MONGO_URL_DIRECT` | ⚠️ Optional | Direct shard URI, only if SRV DNS is blocked on your network |
| `JWT_SECRET` | ✅ | Random string, min 64 chars |
| `JWT_EXPIRES_IN` | ✅ | Token lifetime, e.g. `7d` |
| `CLOUDINARY_CLOUD_NAME` | ✅ | From Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | ✅ | From Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | ✅ | From Cloudinary dashboard |
| `PORT` | ✅ | `5000` locally; Render sets its own |
| `NODE_ENV` | ✅ | `development` or `production` |
| `CLIENT_ORIGIN` | ✅ | Frontend URL for CORS, e.g. `http://localhost:5173` |

### Frontend — `frontend/.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | ✅ | Backend API base, e.g. `http://localhost:5000/api` |

---

## Running the Application

**Terminal 1 — Backend (port 5000):**
```powershell
cd "C:\Users\hp omen\Desktop\Happywebsite\Backend"
npm run dev
```

Expected output:
```
🚀  HappyMart API  →  http://localhost:5000
✅  MongoDB connected: ac-auu0m0n-shard-00-00.4wufxth.mongodb.net
```

**Terminal 2 — Frontend (port 5173):**
```powershell
cd "C:\Users\hp omen\Desktop\Happywebsite\frontend"
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Admin Account Setup

Run once after the backend is connected to MongoDB:

```powershell
cd "C:\Users\hp omen\Desktop\Happywebsite\Backend"
node utils/seedAdmin.js
```

Default credentials (change after first login):
- **Email:** `admin@happymart.co.tz`
- **Password:** `Admin@1234`

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | None | Server and DB status |
| POST | `/api/auth/register` | None | Register customer or seller |
| POST | `/api/auth/login` | None | Log in |
| GET | `/api/auth/me` | JWT | Current user profile |
| GET | `/api/shops` | None | List all active shops |
| POST | `/api/shops` | Seller | Create shop |
| GET | `/api/shops/:slug` | None | Shop + products by slug |
| PUT | `/api/shops/:id` | Seller | Update own shop |
| GET | `/api/products` | None | Browse products (search, filter, sort) |
| GET | `/api/products/:id` | None | Product detail + related |
| POST | `/api/products` | Seller | Create product with images |
| PUT | `/api/products/:id` | Seller | Update own product |
| DELETE | `/api/products/:id` | Seller | Delete own product |
| POST | `/api/orders` | Customer | Place order |
| GET | `/api/orders/my` | Customer | My orders |
| GET | `/api/orders/seller` | Seller | Orders for my shop |
| PATCH | `/api/orders/:id/status` | Seller/Admin | Update status |
| GET | `/api/admin/dashboard` | Admin | Platform statistics |
| GET | `/api/admin/users` | Admin | All users |
| PATCH | `/api/admin/users/:id/toggle` | Admin | Activate/deactivate user |

---

## Deploying to Production

### Step 1 — Prepare MongoDB Atlas
1. Log in at https://cloud.mongodb.com
2. Go to **Network Access** → **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) for cloud deployments.
3. Copy your connection string.

### Step 2 — Deploy Backend to Render
1. Push all code to GitHub (`.env` files are gitignored and must NOT be pushed).
2. Go to https://render.com → **New Web Service** → connect your GitHub repo.
3. Set **Root Directory** to `Backend`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `npm start`.
6. Set **Health Check Path** to `/api/health`.
7. Add environment variables in the Render dashboard:
   - `MONGO_URL` ← your Atlas SRV string
   - `JWT_SECRET` ← your secret
   - `JWT_EXPIRES_IN` ← `7d`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `NODE_ENV` ← `production`
   - `CLIENT_ORIGIN` ← your Vercel URL (add after Step 3)
8. Deploy. Copy your Render URL (e.g. `https://happymart-api.onrender.com`).

### Step 3 — Deploy Frontend to Vercel
1. Go to https://vercel.com → **New Project** → import from GitHub.
2. Set **Root Directory** to `frontend`.
3. Framework preset: **Vite**.
4. Add environment variable:
   - `VITE_API_URL` ← `https://happymart-api.onrender.com/api`
5. Deploy. Copy your Vercel URL (e.g. `https://happymart.vercel.app`).

### Step 4 — Update CORS on Render
Go back to Render → your backend service → Environment:
- Update `CLIENT_ORIGIN` to your Vercel URL.
- Trigger a redeploy.

### Step 5 — Verify
```
https://happymart-api.onrender.com/api/health
```
Should return:
```json
{ "success": true, "server": "running", "database": "connected" }
```

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|-------------|-----|
| "Database unavailable" | MongoDB not connected | Check `MONGO_URL` in .env; whitelist your IP in Atlas |
| Images show "No image" | Missing images in DB or wrong field | Ensure seller uploaded via Add Product form |
| "Network Error" on login | CORS block or API URL wrong | Check `CLIENT_ORIGIN` on backend and `VITE_API_URL` on frontend |
| Login redirects to wrong dashboard | Wrong `role` stored in JWT | Re-register with correct role; check `authController.js` |
| Render service crashes on start | Missing env vars | Check all required vars are set in Render dashboard |
| SRV DNS error on local network | UDP 53 blocked | Set `MONGO_URL_DIRECT` in `Backend/.env` (see `.env.example`) |
| Page refresh returns 404 on Vercel | SPA routing | `vercel.json` rewrites are present — redeploy frontend |

---

*HappyMart — Built for Tanzania 🇹🇿*
