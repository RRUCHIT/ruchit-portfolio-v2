# Ruchit Solanki — 3D Portfolio & Admin CMS

Full-stack MERN + React Three Fiber 3D portfolio website with a protected Admin Dashboard, dual-resume manager, Cloudinary media library, and Nodemailer contact/2FA support.

## Quick Start (Local Development)

### 1. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, CLOUDINARY_*, SMTP_*, ADMIN_EMAIL, ADMIN_PASSWORD
npm run seed
npm run dev
```

To add missing legacy projects and certificates, and update project cover images and verified GitHub links without clearing other data, run this from `server/`:
```bash
npm run sync-legacy-portfolio
```

### 2. Frontend (`client/`)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Visit:
- Public Portfolio: `http://localhost:5173`
- Admin Dashboard: `http://localhost:5173/admin/login`

## Production Deployment

### MongoDB Atlas
1. Create a free M0 cluster on MongoDB Atlas and whitelist `0.0.0.0/0` (or Render IPs).
2. Copy the connection string into `MONGO_URI`.

### Backend on Render
1. Create a **Web Service** pointing to `server/`.
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Add all environment variables from `server/.env.example`, setting `NODE_ENV=production` and `CLIENT_URL=https://your-vercel-domain.vercel.app`.

### Frontend on Vercel
1. Import the repository and set Root Directory to `client`.
2. Framework Preset: `Vite`.
3. Add `VITE_API_URL=https://your-render-service.onrender.com/api`.
4. Deploy (`client/vercel.json` handles SPA routing).
