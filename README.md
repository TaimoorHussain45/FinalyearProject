# SHOP.CO — E-Commerce Platform (Final Year Project)

A full-stack MERN e-commerce application with a customer storefront, user dashboard, Stripe checkout, and an admin panel for products, orders, users, and analytics.

## Live URLs (local development)

| Service | URL |
|---------|-----|
| Frontend (Vite) | http://localhost:5173 |
| Backend API | http://localhost:5000/api |
| Admin panel | http://localhost:5173/AdminPanel |

> Vite may use another port if `5173` is busy — check the terminal output after `npm run dev`.

## Tech stack

### Frontend
- **React 19** + **Vite 6**
- **React Router 7**
- **Tailwind CSS 4**
- **Axios** + centralized `apiService`
- **React Toastify**
- **Stripe** (`@stripe/react-stripe-js`)
- **Recharts** (admin/dashboard charts)
- **Context API** — `AuthContext`, `CartContext`, `ThemeContext`

### Backend
- **Node.js** + **Express 5**
- **MongoDB** + **Mongoose**
- **JWT** authentication + **bcryptjs**
- **Stripe** server-side payments
- **Cloudinary** product image storage
- **Nodemailer** (email)
- **Helmet** + **express-rate-limit** (auth rate limiting)
- Centralized config in `backend/config/environment.js`

## Features

### Storefront
- Product catalog with categories (Men, Women, Child) and `/products` listing
- Product search, filters, and product detail pages (images, reviews, add to cart)
- Shopping cart and wishlist
- Light / dark theme toggle
- Static pages: About, Features, Blog, Delivery Details, Terms, Privacy, Customer Support

### Authentication & users
- Register, sign in, forgot / reset password
- JWT-protected routes; new users always registered with role `user`
- User dashboard: orders, wishlist, reviews, profile, address, notifications
- Account, orders, payments, and manage-deliveries pages

### Checkout & payments
- Stripe Elements checkout flow
- Promo code validation at checkout
- Order confirmation page
- **Dev-only payment bypass** when Stripe is not configured (see env vars below)

### Admin panel (`/AdminPanel`)
- Dashboard overview with charts
- Product management (CRUD, image upload via Cloudinary, stock/colors)
- Order management and status updates
- User management
- Promo codes, feedback, system settings
- Marketing dashboard (campaigns / loyalty — backend routes present)

### Backend modules
Auth, products, cart, wishlist, orders, reviews, payments, inventory, notifications, returns, promo codes, marketing, admin APIs.

## Getting started

### Prerequisites
- **Node.js 18+** (recommended)
- **MongoDB** (Atlas or local)
- **Stripe** test keys (optional for checkout; dev bypass available)
- **Cloudinary** account (for product image uploads)

### 1. Clone and install

```bash
git clone <repository-url>
cd FinalyearProject

# Frontend
npm install

# Backend
cd backend
npm install
```

### 2. Environment variables

**Backend** — copy `backend/.env.example` to `backend/.env`:

```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
CORS_ORIGIN=http://localhost:5173,http://localhost:5174

# Email (Gmail app password or Ethereal for testing)
EMAIL_USER=...
EMAIL_PASS=...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Cloudinary (product images)
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

**Frontend** — copy `.env.example` to `.env` in the project root:

```env
VITE_API_URL=http://localhost:5000/api/
VITE_IMAGE_URL=http://localhost:5000/
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Set true only in local dev to place orders without Stripe configured
VITE_ALLOW_DEV_PAYMENT=false
```

### 3. Run the app

```bash
# Terminal 1 — backend
cd backend
npm run dev

# Terminal 2 — frontend (from project root)
npm run dev
```

### 4. Build for production

```bash
npm run build          # frontend → dist/
cd backend && npm start
```

## Stripe test cards

| Scenario | Card number |
|----------|-------------|
| Success | `4242 4242 4242 4242` |
| Declined | `4000 0000 0000 0002` |
| Insufficient funds | `4000 0000 0000 9995` |

Use any future expiry, any 3-digit CVC, and any billing ZIP.

For local testing **without** Stripe keys, set `VITE_ALLOW_DEV_PAYMENT=true` in the frontend `.env` (development only).

## Project structure

```
FinalyearProject/
├── src/                      # React frontend
│   ├── component/            # UI components (Nav, Cart, Checkout, Footer, …)
│   ├── components/           # Shared widgets (e.g. charts)
│   ├── Pages/                # Route pages
│   ├── Context/              # Auth, Cart, Theme providers
│   ├── services/             # apiService, chartService
│   ├── constant/             # API routes & config
│   └── utils/                # Helpers (productImage, inFlightGuard, filters)
├── AdminPanel/               # Admin UI (separate folder, imported in App)
├── backend/
│   ├── app.js                # Express entry
│   ├── config/               # environment.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/          # auth, admin, rate limit, error handler
│   ├── utils/                # Cloudinary, email, uploads
│   └── scripts/              # Seed / maintenance scripts
├── public/                   # Static assets (payment SVGs, placeholder)
├── .env.example              # Frontend env template
└── AUDIT_REPORT.md           # Security & codebase audit notes
```

## Main frontend routes

| Route | Description |
|-------|-------------|
| `/Shop` | Home / shop landing |
| `/products` | All products (+ search query support) |
| `/Men`, `/Women`, `/Child` | Category listings |
| `/productDetails/:id` | Product detail |
| `/cart`, `/checkout` | Cart & checkout (auth required) |
| `/SignIn`, `/SignUp` | Authentication |
| `/Account`, `/Orders`, `/Payments`, `/ManageDeliveries` | User account (auth required) |
| `/DashboardSection` | User dashboard |
| `/AdminPanel` | Admin shell (admin role) |
| `/about`, `/Features`, `/Blog`, `/CustomerSupport` | Info pages |
| `/DeliveryDetails`, `/TermsConditions`, `/PrivacyPolicy` | Legal / shipping info |

## API overview

Base URL: `http://localhost:5000/api`

| Area | Examples |
|------|----------|
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/profile` |
| Products | `GET /products`, `GET /products/:id`, `POST /products` (admin) |
| Cart | `GET /cart`, `POST /cart`, `DELETE /cart/item/:id` |
| Orders | `POST /orders`, `GET /orders/my-orders`, `POST /orders/:id/cancel` |
| Wishlist | `GET /wishlist`, `POST /wishlist/add`, `DELETE /wishlist/remove/:productId` |
| Reviews | `POST /reviews`, `GET /reviews/product/:productId` |
| Payments | `POST /payments/create-intent`, `POST /payments/confirm` |
| Admin | `GET /admin/users`, product/order management under respective routers |

Product create/update and image upload require an **admin** JWT.

## Security (implemented)

- JWT on protected routes; `adminMiddleware` on admin/product mutations
- Registration forces `role: 'user'` (client cannot self-promote to admin)
- Rate limiting on login/register (`authRateLimiter`)
- Helmet with CSP
- Centralized error handler and 404 handler
- CORS restricted to configured origins
- Cloudinary for uploads (no ad-hoc local file paths in production flow)

See `AUDIT_REPORT.md` for the full audit and remaining recommendations.

## Scripts

| Command | Location | Purpose |
|---------|----------|---------|
| `npm run dev` | root | Start Vite dev server |
| `npm run build` | root | Production frontend build |
| `npm run dev` | backend | Start API with nodemon |
| `npm start` | backend | Start API (production) |
| `npm run create-promocodes` | backend | Seed sample promo codes |

## Contributing

1. Fork the repository  
2. Create a feature branch  
3. Commit changes with clear messages  
4. Open a pull request  

## License

MIT License — see project license file if present.

## Authors

Final Year Project — update with your name and GitHub profile.

## Support

Open a GitHub issue for bugs or setup questions.

---

**Note:** Configure both frontend and backend `.env` files before running. Use Stripe test mode and Cloudinary for full checkout and admin product upload flows.
