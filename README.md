# HappyMart – Tanzania's Multi-Vendor E-Commerce Marketplace

A complete MERN Stack marketplace built for Tanzania, supporting multiple independent sellers, customers, and an administrator.

---

## Technologies
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v7, Axios, Leaflet, Lucide React |
| Backend  | Node.js, Express 4, Mongoose 8, JWT, bcryptjs, Multer |
| Database | MongoDB Atlas |
| Images   | Cloudinary |
| Maps     | Leaflet + OpenStreetMap (free, no API key needed) |

---

## Folder Structure
```
Happywebsite/
├── frontend/        ← React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── seller/
│   │   │   ├── customer/
│   │   │   └── admin/
│   │   ├── services/api.js
│   │   └── utils/
│   └── package.json
├── Backend/         ← Node.js + Express API
│   ├── Config/
│   ├── Controller/
│   ├── middleware/
│   ├── Models/
│   ├── Routes/
│   ├── utils/
│   └── Server.js
└── README.md
```

---

## Prerequisites
- Node.js 18+ (download: https://nodejs.org)
- MongoDB Atlas account (free): https://cloud.mongodb.com
- Cloudinary account (free): https://cloudinary.com

---

## Installation

```powershell
# 1. Install backend packages
cd "C:\Users\hp omen\Desktop\Happywebsite\Backend"
npm install

# 2. Install frontend packages
cd "C:\Users\hp omen\Desktop\Happywebsite\frontend"
npm install
```

---

## Environment Variables

### Backend – `Backend/.env`
```
MONGO_URL=mongodb+srv://<user>:<pass>@cluster.mongodb.net/happymart
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
JWT_SECRET=a_long_random_secret_string
JWT_EXPIRES_IN=7d
```

### Frontend – `frontend/.env`
```
VITE_API_URL=http://localhost:5000/api
```

---

## Create Admin Account (run once)
```powershell
cd "C:\Users\hp omen\Desktop\Happywebsite\Backend"
node utils/seedAdmin.js
```
Default: `admin@happymart.co.tz` / `Admin@1234`

---

## Running the Application

**Terminal 1 – Backend:**
```powershell
cd "C:\Users\hp omen\Desktop\Happywebsite\Backend"
npm run dev
```
→ `http://localhost:5000`

**Terminal 2 – Frontend:**
```powershell
cd "C:\Users\hp omen\Desktop\Happywebsite\frontend"
npm run dev
```
→ `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | Public | Register customer or seller |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | JWT | Get current user |
| GET | /api/shops | Public | List all shops |
| GET | /api/shops/:slug | Public | Get shop + products |
| POST | /api/shops | Seller | Create shop |
| PUT | /api/shops/:id | Seller | Update own shop |
| GET | /api/products | Public | Browse products |
| GET | /api/products/:id | Public | Product detail |
| POST | /api/products | Seller | Add product + images |
| PUT | /api/products/:id | Seller | Edit own product |
| DELETE | /api/products/:id | Seller | Delete own product |
| POST | /api/orders | Customer | Place order |
| GET | /api/orders/my | Customer | Customer orders |
| GET | /api/orders/seller | Seller | Seller orders |
| PATCH | /api/orders/:id/status | Seller/Admin | Update status |
| GET | /api/admin/dashboard | Admin | Platform stats |
| GET | /api/admin/users | Admin | All users |

---

## User Roles

| Role | Register via | Dashboard |
|------|-------------|-----------|
| Customer | /register | /customer/dashboard |
| Seller | /register?role=seller | /seller/dashboard |
| Admin | seedAdmin.js only | /admin |

---

## Currency
All prices are in **Tanzanian Shilling (TSh)**. Example: `TSh 25,000`

## Map
Delivery location uses **Leaflet + OpenStreetMap** – no API key required.
Default map center: **Dar es Salaam, Tanzania** (-6.792354, 39.209083)

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| MongoDB connection fails | Check MONGO_URL in Backend/.env. Ensure your IP is whitelisted in Atlas. |
| Cloudinary upload fails | Check CLOUDINARY_CLOUD_NAME, API_KEY, API_SECRET |
| Frontend can't reach API | Ensure backend is running on port 5000 |
| npm install timeout | Run `npm install` again or use a stable internet connection |
