# AUREUS STUDIOS — Men's Fashion E-Commerce Platform

A full-stack men's fashion e-commerce platform built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express.js + MongoDB Atlas** on the backend.

---

## Live Deployment Links

- **Live Website (Frontend on Vercel):** https://mens-fashion-ecommerce-frontend-y65.vercel.app/
- **Backend API (Render):** https://mens-fashion-ecommerce.onrender.com
- **Backend Health Check:** https://mens-fashion-ecommerce.onrender.com/api/health
- **GitHub Repository:** https://github.com/harshitsehrawat40-art/mens-fashion-ecommerce

```text
Visitor ─▶ React Website on Vercel ─▶ Node.js / Express API on Render ─▶ MongoDB Atlas
```

---

## Tech Stack

### Frontend (`frontend/`)
- **React 18** + **Vite**
- **React Router DOM v6** (`/`, `/catalog`, `/product/:id`, `/checkout`, `/login`, `/admin`)
- **Tailwind CSS** (`Montserrat` & `Inter` typography + custom editorial color tokens)
- **React Context API** (`StoreContext`) for cart, wishlist, and search state

### Backend (`backend/`)
- **Node.js** (ES Modules) + **Express.js**
- **MongoDB Atlas** + **Mongoose** (`User`, `Product`, `Order`, `Task`, `Newsletter`)
- **JWT (`jsonwebtoken`)** authentication & admin role protection
- **bcryptjs** password hashing
- **express-validator** request validation
- **Helmet** & **CORS** security middleware

---

## Project Structure

```text
mens-fashion-ecommerce/
├── aureus_studios*/           # Initial UI design prototypes (Google Stitch exports)
├── frontend/                  # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/        # Storefront/Admin layouts, header, footer, cards, modals
│   │   ├── context/           # StoreContext (cart, wishlist, search)
│   │   ├── data/              # Brand navigation & product catalog data
│   │   ├── pages/             # Home, Catalog, ProductDetails, Checkout, Login, Admin
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── backend/                   # Node.js + Express + MongoDB REST API
│   ├── src/
│   │   ├── config/db.js       # MongoDB Atlas connection
│   │   ├── middleware/        # auth.js, validate.js, errorHandler.js
│   │   ├── models/            # User, Product, Order, Task, Newsletter
│   │   ├── routes/            # auth, products, cart, orders, newsletter, tasks, admin
│   │   ├── seed/seedData.js   # Startup seed hook
│   │   ├── app.js             # Express app, Helmet, CORS, /api/health, routes
│   │   └── server.js          # Server entry point (0.0.0.0 on process.env.PORT)
│   ├── .env.example
│   ├── package-lock.json
│   └── package.json
├── vercel.json                # Vercel static build configuration
└── README.md
```

---

## Part 1: Step-by-Step Guide — How This Website Was Built From Scratch

**Workflow:**  
`Project Idea → UI Design → React Frontend → Frontend Testing → Backend Development → Database Integration → Full Application Testing → GitHub Push`

### Step 1: Plan the Project Idea
- Defined the goal: an architectural menswear e-commerce platform (**AUREUS STUDIOS**) where visitors can browse curated collections, filter and inspect products, manage a shopping bag & wishlist, place orders with promo codes, authenticate via JWT, and monitor KPIs/inventory in an admin dashboard.

### Step 2: Design the Frontend UI
- Used **Google Stitch** to generate the initial responsive UI screens and editorial visual layout (stored across the `aureus_studios*` prototype directories):
  - Homepage
  - Product Catalog
  - Product Details
  - Checkout
  - Admin Dashboard

### Step 3: Open the Project in Antigravity IDE & Convert UI into React
- Loaded the project workspace in **Antigravity IDE**.
- Created the `frontend/` React + Vite application and converted each design screen into reusable components and routed pages (`HomePage`, `CatalogPage`, `ProductDetailsPage`, `CheckoutPage`, `LoginPage`, `AdminDashboardPage`).
- Preserved the original typography, color tokens, and layout inside `frontend/tailwind.config.js` and `frontend/src/index.css`.

### Step 4: Verify the Frontend
- Installed dependencies (`npm install`) and ran the Vite dev server (`npm run dev`).
- Verified all routes, header/footer navigation, quick-view & size-guide modals, cart updates, and mobile/desktop responsiveness without console or build errors.

### Step 5: Develop the Backend & Database Models
- Created the separate `backend/` folder using Node.js, Express.js, and Mongoose (`MongoDB Atlas`):
  - **Auth (`/api/auth`):** User registration, login, bcrypt password hashing, JWT token generation, and `/me` profile route.
  - **Products (`/api/products`):** Search, category/brand/size/color/price filtering, sorting, and admin CRUD.
  - **Cart & Wishlist (`/api/cart`):** Sync cart items and toggle wishlist items for authenticated customers.
  - **Orders (`/api/orders`):** Coupon validation (`AUREUS10`, `VIP20`), order placement, order history, and admin status updates.
  - **Admin & Operations (`/api/admin`, `/api/tasks`, `/api/newsletter`):** KPI summary, inventory alerts, recent orders, operations tasks, and newsletter subscriptions.
  - **Security & Config:** Added `helmet`, origin-whitelisted `cors`, `express-validator`, centralized error handling, `/api/health`, and `.env.example` (with no real secrets).

### Step 6: Run and Test the Complete Application Locally
1. **Start Backend:**
   ```bash
   cd backend
   cp .env.example .env   # Fill in MONGODB_URI, JWT_SECRET, CORS_ORIGIN
   npm install
   npm run dev
   ```
   Verify health check at `http://localhost:5000/api/health`.
2. **Start Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` and test navigation, catalog filtering, checkout, login, and admin dashboard flows.

### Step 7: Push the Project to GitHub
- Configured `.gitignore` in both the repository root and `backend/` to exclude `node_modules/`, `.env`, `.env.local`, `dist/`, `build/`, and `*.log`.
- Verified no real database passwords, JWT secrets, or private keys are committed.
- Committed and pushed to GitHub:
  ```bash
  git init
  git add .
  git commit -m "Initial commit: full-stack application"
  git branch -M main
  git remote add origin https://github.com/harshitsehrawat40-art/mens-fashion-ecommerce.git
  git push -u origin main
  ```

### Step 8: Pre-Deployment Checklist
- [x] Frontend UI is complete and responsive.
- [x] React pages and navigation work cleanly.
- [x] Backend REST APIs and Mongoose schemas are implemented.
- [x] Authentication, validation, Helmet, and CORS are configured.
- [x] `.env` and `node_modules/` are excluded by `.gitignore`.
- [x] Project code and `README.md` are pushed to GitHub (`main`).

---

## Part 2: Beginner Deployment Guide (React on Vercel + Node.js on Render)

### Before You Start
1. Confirm your latest code is pushed to GitHub (`main`).
2. Never upload `.env`, real passwords, or secret keys to GitHub.
3. Never put backend secrets (like `MONGODB_URI` or `JWT_SECRET`) inside Vercel frontend environment variables.
4. Deploy the **Backend on Render first** so you have the public Backend URL ready for Vercel.

---

### A. Deploy the Backend on Render

1. **Sign in to Render:** Open https://render.com and log in with your GitHub account.
2. **Connect Repository:** Click **New** → **Web Service** → connect `harshitsehrawat40-art/mens-fashion-ecommerce`.
3. **Enter Backend Deployment Settings:**

   | Render Setting | Value for This Project |
   |----------------|------------------------|
   | **Name** | `mens-fashion-ecommerce` |
   | **Branch** | `main` |
   | **Root Directory** | `backend` |
   | **Runtime** | `Node` |
   | **Build Command** | `npm install` *(or `npm ci`)* |
   | **Start Command** | `npm start` *(runs `node src/server.js`)* |
   | **Health Check Path** | `/api/health` |

4. **Add Backend Environment Variables** (under **Environment**):

   | Key | Required? | Purpose / Example Value |
   |-----|-----------|-------------------------|
   | `NODE_ENV` | Optional (Recommended) | `production` |
   | `PORT` | Injected by Render | `5000` (code reads `process.env.PORT \|\| 5000` and binds `0.0.0.0`) |
   | `MONGODB_URI` | **Compulsory** | MongoDB Atlas URI (`mongodb+srv://<username>:<password>@<cluster-url>/aureus_studios?retryWrites=true&w=majority`) |
   | `JWT_SECRET` | **Compulsory** | Strong random string (32+ characters) for signing/verifying JWT tokens |
   | `JWT_EXPIRES_IN` | Optional | Token expiration (defaults to `7d`) |
   | `CORS_ORIGIN` | **Compulsory in production** | Allowed frontend URLs, e.g. `https://mens-fashion-ecommerce-frontend-y65.vercel.app` |
   | `RAZORPAY_KEY_ID` | Optional | Reserved placeholder for future Razorpay integration |
   | `RAZORPAY_KEY_SECRET` | Optional | Reserved placeholder for future Razorpay integration |

   > **MongoDB Atlas tips:** Ensure **Database Access** has the user/password matching `MONGODB_URI` (URL-encode special characters in passwords) and **Network Access** allows `0.0.0.0/0` for Render's dynamic IPs.

5. **Create & Check the Service:**
   - Click **Create Web Service** and wait for deployment to finish.
   - Verify the live health endpoint:  
     https://mens-fashion-ecommerce.onrender.com/api/health  
     Expected JSON response:
     ```json
     { "success": true, "status": "ok", "database": "connected" }
     ```

---

### B. Deploy the React Frontend on Vercel

1. **Sign in to Vercel:** Open https://vercel.com and log in with GitHub.
2. **Import Project:** Click **Add New** → **Project** → import `mens-fashion-ecommerce`.
3. **Configure Frontend Settings:**

   | Vercel Setting | Value for This Project |
   |----------------|------------------------|
   | **Framework Preset** | `Vite` |
   | **Root Directory** | `frontend` |
   | **Build Command** | `npm run build` |
   | **Output Directory** | `dist` |

4. **Frontend Environment Variables:**
   - **Currently required:** None (the current React/Vite build does not reference `import.meta.env.*` / `VITE_*` variables yet).
   - **When connecting live API calls later:** Add `VITE_API_URL` = `https://mens-fashion-ecommerce.onrender.com` (select **Production**), then redeploy Vercel.
5. **Deploy & Verify:**
   - Click **Deploy** and open the live URL:  
     https://mens-fashion-ecommerce-frontend-y65.vercel.app/

---

### C. Connect Frontend & Backend + Publish Future Updates

1. **Allow Vercel in Render CORS:**
   - In Render → **Environment**, set `CORS_ORIGIN` to `https://mens-fashion-ecommerce-frontend-y65.vercel.app`.
   - Save changes so Render restarts with the updated CORS allowlist.
2. **Redeploy After Env Changes:**
   - Any environment variable update on Vercel or Render requires a redeploy/restart to take effect.
3. **Publishing Later Updates:**
   - Push approved changes to GitHub `main` → Render and Vercel automatically rebuild and deploy the latest commits.

---

### D. Common Deployment Issues & Troubleshooting

| Problem | Possible Reason | What To Do |
|---------|----------------|------------|
| **Render failed with `ERR_MODULE_NOT_FOUND`** | File missing from GitHub or wrong relative import | Check `git status`, push missing files, verify exact path/case |
| **Render failed with `bad auth : authentication failed`** | Wrong Atlas username/password or unencoded special chars in `MONGODB_URI` | Update Atlas Database Access password and `MONGODB_URI` in Render Environment |
| **Render fails during `npm ci`** | Missing `backend/package-lock.json` | Commit `backend/package-lock.json` or use `npm install` |
| **CORS error in browser** | Frontend Vercel URL missing from `CORS_ORIGIN` | Add exact Vercel URL (`https://...vercel.app`, no trailing slash) to `CORS_ORIGIN` on Render |
| **Env change has no effect** | Running deployment uses old env snapshot | Redeploy the service in Vercel or save/redeploy in Render |
| **Need help debugging logs** | Build or runtime error in Render/Vercel | Copy logs, **hide all passwords/secrets (`[HIDDEN]`)**, inspect code before fixing |

---

### E. Final Deployment Checklist
- [x] GitHub repository contains both `frontend/` and `backend/` without `.env` or secrets.
- [x] Render backend Web Service configured (`backend/`, `npm install`, `npm start`, `/api/health`).
- [x] Required backend environment variables (`MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`) set in Render.
- [x] Vercel frontend deployed (`frontend/`, `Vite`, `npm run build`, `dist/`).
- [x] Live URLs verified:
  - Frontend: https://mens-fashion-ecommerce-frontend-y65.vercel.app/
  - Backend: https://mens-fashion-ecommerce.onrender.com
