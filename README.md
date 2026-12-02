# AUREUS STUDIOS — Men's Fashion E-Commerce Platform

A modern full-stack men's fashion e-commerce platform featuring an editorial storefront, product catalog, product detail views, checkout flow, authentication, and an admin dashboard.

---

## Live Links

- **Live Website (Frontend on Vercel):** https://mens-fashion-ecommerce-frontend-y65.vercel.app/
- **Backend API (Render):** https://mens-fashion-ecommerce.onrender.com
- **API Health Check:** https://mens-fashion-ecommerce.onrender.com/api/health
- **GitHub Repository:** https://github.com/harshitsehrawat40-art/mens-fashion-ecommerce

---

## Tech Stack

### Frontend
- **React 18** + **Vite**
- **React Router DOM v6** for storefront and admin routing
- **Tailwind CSS** with custom typography (`Montserrat`, `Inter`) and color tokens
- **React Context API** (`StoreContext`) for cart, wishlist, and search state

### Backend
- **Node.js** (ES Modules) + **Express.js**
- **MongoDB Atlas** + **Mongoose** ODM
- **JWT (`jsonwebtoken`)** authentication & role-based access (`customer`, `admin`)
- **bcryptjs** for password hashing
- **express-validator** for request payload validation
- **Helmet** & **CORS** for API security

### Deployment & Infrastructure
- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render Web Service
- **Database:** MongoDB Atlas

---

## Project Structure

```text
mens-fashion-ecommerce/
├── frontend/                  # React + Vite + Tailwind CSS storefront & admin UI
│   ├── src/
│   │   ├── components/        # Header, Footer, Layouts, Product Cards, Modals
│   │   ├── context/           # StoreContext (cart, wishlist, search state)
│   │   ├── data/              # Brand navigation & catalog product data
│   │   ├── pages/             # Home, Catalog, ProductDetails, Checkout, Login, Admin
│   │   ├── App.jsx            # Client-side routes
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── package.json
├── backend/                   # Node.js + Express + MongoDB REST API
│   ├── src/
│   │   ├── config/db.js       # MongoDB Atlas connection
│   │   ├── middleware/        # JWT auth, validation, centralized error handler
│   │   ├── models/            # User, Product, Order, Task, Newsletter schemas
│   │   ├── routes/            # REST API route modules
│   │   ├── seed/seedData.js   # Startup seed hook
│   │   ├── app.js             # Express app, Helmet, CORS, routes, /api/health
│   │   └── server.js          # Server entry point (binds 0.0.0.0 on process.env.PORT)
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## How This Website Was Made (Step-by-Step)

### Step 1: UI Design & Design System Setup
- Designed an architectural menswear storefront aesthetic (`AUREUS STUDIOS`) using a monochrome and warm neutral palette (`#f9f9f9` surface, `#000000` primary, `#735a36` secondary accents).
- Configured custom colors, spacing, typography scale (`Montserrat` headings and `Inter` body text), and radii inside `frontend/tailwind.config.js`.

### Step 2: Building the React Storefront & Admin UI
- Initialized the React + Vite frontend inside `frontend/` with `react-router-dom`.
- Created reusable layouts (`StorefrontLayout`, `AdminLayout`), navigation (`StorefrontHeader`, `StorefrontFooter`), product cards (`HomeProductCard`, `CatalogProductCard`), and interactive modals (`QuickViewModal`, `SizeGuideModal`).
- Built client pages in `frontend/src/pages/`:
  - `/` — Editorial Homepage (`HomePage`)
  - `/catalog` — Filterable & Sortable Catalog (`CatalogPage`)
  - `/product/:id` — Product Details with sizing, colors, and gallery (`ProductDetailsPage`)
  - `/checkout` — Cart & Order Checkout (`CheckoutPage`)
  - `/login` — Customer / Admin Login (`LoginPage`)
  - `/admin` — Admin Overview Dashboard (`AdminDashboardPage`)
- Managed cart items, quantities, wishlist toggles, and search queries globally via `StoreContext`.

### Step 3: Designing the MongoDB Database Models
- Created Mongoose schemas inside `backend/src/models/`:
  - `User` — Full name, unique email, bcrypt password hash, role (`customer` / `admin`), persisted `cartItems`, and `wishlistIds`.
  - `Product` — Slug, SKU, name, brand, category, pricing, discount, colors, sizes, stock count, rating, and imagery.
  - `Order` — Unique order number (`#AUR-XXXX`), customer and delivery details, payment method (`upi`, `card`, `gateway`, `cod`), coupon breakdown, and status (`Processing`, `Shipped`, `Delivered`, `Cancelled`).
  - `Task` & `Newsletter` — Admin operations tasks and subscriber emails.

### Step 4: Building Secure Express REST APIs
- Built modular Express routers inside `backend/src/routes/` and wired them in `backend/src/app.js`:
  - `GET /api/health` — Server and MongoDB connection health check
  - `/api/auth` — User registration, login, and authenticated profile (`/me`)
  - `/api/products` — Public catalog search/filter/sort and admin CRUD
  - `/api/cart` — Authenticated cart sync and wishlist toggling
  - `/api/orders` — Promo code validation (`AUREUS10`, `VIP20`), order placement, order history, and admin status updates
  - `/api/newsletter` — Newsletter subscription
  - `/api/tasks` — Authenticated operations task CRUD
  - `/api/admin` — Admin-only dashboard KPIs, inventory summary, and recent orders
- Protected routes with JWT verification (`protect`, `optionalAuth`, `requireAdmin`), `helmet`, origin-whitelisted `cors`, and `express-validator`.

### Step 5: Cloud Deployment (MongoDB Atlas + Render + Vercel)
1. **Database (MongoDB Atlas):** Created a cluster, configured a database user, and allowed network access for cloud deployment.
2. **Backend (Render Web Service):**
   - Root Directory: `backend`
   - Build Command: `npm install` (or `npm ci`)
   - Start Command: `npm start` (`node src/server.js`)
   - Health Check Path: `/api/health`
   - Configured `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV=production`, and `CORS_ORIGIN=https://mens-fashion-ecommerce-frontend-y65.vercel.app`.
3. **Frontend (Vercel):**
   - Framework Preset: `Vite`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

---

## Running Locally

### 1. Clone the Repository
```bash
git clone https://github.com/harshitsehrawat40-art/mens-fashion-ecommerce.git
cd mens-fashion-ecommerce
```

### 2. Start the Backend
```bash
cd backend
cp .env.example .env
# Update .env with your MongoDB URI, JWT_SECRET, and CORS_ORIGIN
npm install
npm run dev
```
The API will run at `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will run at `http://localhost:5173`.
