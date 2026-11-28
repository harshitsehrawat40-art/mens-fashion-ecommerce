# Stitch Men’s Fashion – Backend

## Overview
An Express.js API that powers the React e‑commerce frontend.

- **Authentication** – JWT, password hashing with bcrypt.
- **Task management** – CRUD endpoints (`/api/tasks`).
- **Orders, products, cart, newsletter, admin** – already scaffolded.
- **MongoDB** persistence via Mongoose.
- **CORS** restricted to the React dev origin.
- **Environment** – configurable via `.env`.

## Prerequisites
- Node.js (v18+ recommended) – already installed.
- MongoDB instance (local or Atlas) – you must provide the connection string.
- (Optional) `npm` access to install dependencies.

## Setup

1. **Clone / open the repository**
   ```powershell
   cd path\to\stitch_men_s_fashion_e_commerce_platform
   ```

2. **Create a `.env` file**
   ```powershell
   cp .env.example .env
   ```
   Edit `.env` and fill in:
   - `MONGO_URI` – MongoDB connection string.
   - `JWT_SECRET` – a strong random string.
   - `PORT` – port for the API (default 5000).
   - `CORS_ORIGIN` – e.g. `http://localhost:5173`.

3. **Install dependencies**
   ```powershell
   cd backend
   npm install
   ```

4. **Start the development server**
   ```powershell
   npm run dev
   ```
   The server will:
   - Connect to MongoDB.
   - Seed initial data (if any).
   - Listen on `http://localhost:{PORT}`.

5. **Run a quick health check**
   ```powershell
   curl http://localhost:5000/api/health
   ```

## API Summary

| Method | Path | Protected? | Description |
|--------|------|------------|-------------|
| `POST` | `/api/auth/register` | No | Register a new user |
| `POST` | `/api/auth/login` | No | Login, receive JWT |
| `GET`  | `/api/auth/me` | Yes | Get current user |
| `GET`  | `/api/tasks` | Yes | List user’s tasks |
| `POST` | `/api/tasks` | Yes | Create a task |
| `PATCH`| `/api/tasks/:id` | Yes | Update a task |
| `DELETE`| `/api/tasks/:id` | Yes | Delete a task |
| (others) | `/api/products`, `/api/cart`, `/api/orders`, `/api/newsletter`, `/api/admin` | Vary | Existing routes from earlier work |

All responses follow `{ success: boolean, ... }`.

## Testing
Use Postman, Insomnia, or `curl`. Example login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"secret123"}'
```

Copy the `token` returned and add it to subsequent requests:

```bash
-H "Authorization: Bearer <token>"
```

## Common Issues
- **MongoDB connection error** – ensure `MONGO_URI` is correct and the DB is reachable.
- **CORS blocked** – confirm the frontend URL matches an entry in `CORS_ORIGIN`.
- **Missing env vars** – the server will exit with a clear error message.

## License
MIT
