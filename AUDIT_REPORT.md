# MERN Stack Audit Report — Final Year Project

**Audit date:** August 13, 2026  
**Auditor role:** Senior MERN stack developer review  
**Scope:** Full stack — frontend (`src/`, `AdminPanel/`), backend (`backend/`), config, security, deploy readiness  
**Revision:** Post-theme rollout + pre-deployment verification pass

---

## Executive Summary

**Current maturity: Late-stage FYP / pre-production beta (~72–75%)**

The project delivers a working end-to-end MERN e-commerce application: React/Vite storefront, Express/MongoDB API, JWT auth, Stripe checkout, and a functional admin panel with responsive layout and light/dark/system theme support.

Since the original frontend-only audit, **major structural bugs were fixed** (providers mounted, auth unified, cart context decoupled, `/Orders` routing corrected, storefront dark mode restored, admin panel themed). Production build passes (`npm run build` ✓, ~1.18 MB JS bundle).

The project remains **not production-ready**. Critical backend authorization gaps allow any authenticated user to mutate products and upload images publicly. Three legacy management routes are unprotected on the frontend. Dev logging is widespread. The storefront has **no mobile navigation menu**.

### Go / No-Go Verdict

| Context | Verdict | Rationale |
|---------|---------|-----------|
| **FYP demo / merge to main** | **Go** | Core flows work; build passes; theme and admin UX are presentable |
| **Production deploy** | **Conditional No-Go** | Fix P0 security items, env config, console.log cleanup, mobile nav, and E2E checkout with real Stripe keys first |

| Area | Status |
|------|--------|
| Core shopping flow | ✅ Working |
| Auth (frontend) | ✅ Working; flash-redirect on refresh |
| Auth (backend RBAC) | ❌ Broken on product mutation + upload routes |
| Admin panel | ✅ Mostly wired; mobile drawer + theme |
| Theme system (light/dark/system) | ✅ Core pages done; secondary pages incomplete |
| Security hardening | ❌ Incomplete |
| Automated tests | ❌ None |
| Deploy readiness | ⚠️ Needs work |

---

## What's Been Fixed Since Original Audit

| Issue (original) | Status | Evidence |
|------------------|--------|----------|
| `AuthProvider` / `ThemeProvider` not mounted | **Fixed** | `src/main.jsx` — provider chain: Theme → Auth → Cart → App |
| Rules of Hooks violation in `App.jsx` | **Fixed** | Single `useAuth()` at component top level |
| Duplicate auth in `CartContext` | **Fixed** | `CartContext.jsx` is cart-only; syncs via `authStatusChange` event |
| `/Orders` route served mock data | **Fixed** | `/Orders` → `<AboutUser />` → live `UserProfile/Orders.jsx` |
| `SignIn` bypassed auth context | **Fixed** | Uses `useAuth().login()` |
| `filteredProducts` redundant state | **Fixed** | `Men.jsx`, `Women.jsx`, `Child.jsx`, `OurProducts.jsx` use `useMemo` |
| `ProductFilters` redundant `localFilters` | **Fixed** | Fully controlled via `filters`/`setFilters` props |
| Dark mode unwired | **Fixed (core)** | `ThemeProvider` + `dark:` in ~35 storefront/admin files |
| Hardcoded hex `#0000001A` etc. | **Fixed** | Semantic tokens in `src/config/theme.js`; 0 arbitrary hex in components |
| Admin stubs (Feedback, Promo) | **Fixed** | Live API integration in `ManageFeedback.jsx`, `PromoCodeManagement.jsx` |
| Admin mobile nav | **Fixed** | `AdminPanel.jsx` — hamburger, off-canvas sidebar, Escape/route close |
| Admin dark mode | **Fixed** | All admin pages + `adminStyles.js` shared tokens |
| Storefront dark mode regression | **Fixed** | Shop, product cards, checkout, About, Contact, SubscribeUs |
| Admin theme toggle missing | **Fixed** | `ThemeToggle` in admin sidebar |
| `gray-8000` typo | **Fixed** | `SystemSettings.jsx`, `PromoCodeManagement.jsx` |
| Admin "Back to Website" link | **Added** | Sidebar + mobile header → `/Shop` |

---

## Critical Issues (Must Fix Before Production)

### 1. Product API lacks admin authorization on create/update

- **File:** `backend/routes/productRoutes.js` lines 21–23; `productController.js` line 98
- **What's wrong:** `POST /`, `PUT /:id` use `authMiddleware` only. Controller checks `req.user?.id` but **not** `req.user.role === 'admin'`. Any registered user can create or update products.
- **Note:** `DELETE` does check admin role (lines 394–401) — inconsistent.
- **Fix:** Add `adminMiddleware` to all mutation routes, or enforce admin role in controller for add/update.

### 2. Unauthenticated image upload endpoint

- **File:** `backend/routes/productRoutes.js` line 19
- **What's wrong:** `POST /api/products/upload-image` has **zero auth middleware**. Public file upload to `backend/public/uploads/`.
- **Fix:** Require `authMiddleware` + `adminMiddleware` before upload handler.

### 3. Self-registration as admin

- **File:** `backend/controllers/userController.js` lines 49–56, 82–87
- **What's wrong:** Client can send `{ role: "admin" }` on register and receive admin privileges. Role is taken directly from `req.body`.
- **Fix:** Ignore `role` from request body on public register; assign `'user'` always. Create admins via seed script only.

### 4. Unprotected frontend management routes

- **File:** `src/App.jsx` lines 439–441
- **What's wrong:** `/order-management`, `/inventory-management`, `/payment-management` have no `ProtectedRoute` or `requiredRole="admin"`.
- **Fix:** Wrap in admin `ProtectedRoute` or remove routes and consolidate under `AdminPanel`.

---

## High Issues

| # | Issue | File/Location |
|---|-------|---------------|
| 5 | Global error handler not registered; no 404 catch-all | `backend/app.js` — `errorHandler.js` never `app.use()`'d |
| 6 | `environment.js` is dead code — production guards never run | `backend/config/environment.js` not imported by `app.js` |
| 7 | Sensitive data logged in auth flow (`console.log(req.body)` on register) | `backend/controllers/userController.js` line 36 |
| 8 | `ProtectedRoute` ignores `isLoading` — flash redirect on page refresh | `src/App.jsx` lines 95–100 |
| 9 | Dev payment bypass when Stripe key missing | `src/component/Checkout/Checkout.jsx` |
| 10 | Hardcoded `localhost:5000` image URLs in Nav | `src/component/NavBar/Nav.jsx` |
| 11 | No rate limiting on auth endpoints | Backend — not implemented |
| 12 | CSP disabled in Helmet | `backend/app.js` lines 56–60 |
| 13 | Admin stub UI buttons (no handlers) | See Admin Panel section below |
| 14 | `ProductManagement` — `description.substring()` can throw if null | Line 920 (optional chaining used in filter at 483, not in render) |

---

## Medium Issues

| # | Issue | File/Location |
|---|-------|---------------|
| 15 | Storefront mobile navigation missing (nav links `hidden md:flex`) | `src/component/NavBar/Nav.jsx` lines 59, 78 |
| 16 | Theme tokens partially adopted (~19 `primary-*` vs ~100+ `blue-*`) | `src/config/theme.js`, storefront components |
| 17 | Secondary pages lack dark mode | `Blog.jsx`, `FAQ.jsx`, `UserDashboard.jsx` — no `dark:` variants |
| 18 | JWT stored in `localStorage` (XSS risk) | `src/Context/AuthContext.jsx`, `src/services/apiService.js` |
| 19 | Frontend ships server-side packages (`bcryptjs`, `jsonwebtoken`) | Root `package.json` |
| 20 | Duplicate icon libraries (`react-icons`, `lucide-react`, `react-feather`) | `package.json` |
| 21 | Heavy overlapping UI deps (MUI, Toolpad, Headless UI, Tailwind); no code splitting | `package.json`, `vite.config.js` |
| 22 | `Account.jsx` re-fetches profile instead of using `useAuth().user` | `src/Pages/Account.jsx` |
| 23 | Redundant auth guards in `AboutUser`, `MarketingDashboard` | Multiple files |
| 24 | Route casing inconsistency (`/shop` vs `/Shop`, mixed PascalCase) | `src/App.jsx`, `Nav.jsx` |
| 25 | User model lacks email format validation / explicit indexes | `backend/models/User.js` |
| 26 | README outdated (claims email verification, rate limiting, sanitization) | `README.md` |
| 27 | Footer uses `absolute` positioning — layout risk on small screens | `src/component/Footer/Footer.jsx` |

---

## Low Issues

| # | Issue | File/Location |
|---|-------|---------------|
| 28 | Dead mock `Pages/Orders.jsx` — unreachable, safe to delete | `src/Pages/Orders.jsx` |
| 29 | Backend dev/test artifacts in repo | `backend/test*.js`, `backend/scripts/delete*.js` |
| 30 | Naming typos persist (`Coustom*`, `SecondCrad`, `Carosouls`, `Subscribe Page/`) | `src/component/` |
| 31 | Split component directories (`component/` vs `components/`) | `src/` |
| 32 | Duplicate cart totals logic (TotalBill vs Checkout) | `TotalBill.jsx`, `Checkout.jsx` |
| 33 | `MarketingDashboard` filter select and campaign modal partially wired | `src/Pages/MarketingDashboard.jsx` |
| 34 | `SystemSettings` placeholder Admin/DB action buttons | `AdminPanel/SystemSettings.jsx` |

---

## Project Structure

```
FinalyearProject/
├── src/                    # React/Vite frontend
│   ├── Pages/              # Route pages (PascalCase)
│   ├── component/          # Main UI (singular, typo folders)
│   ├── components/charts/  # Charts only (plural)
│   ├── Context/            # Auth, Cart, Theme providers
│   ├── config/theme.js     # Design tokens + semanticClassReference
│   ├── constant/api.js     # API URLs + route map
│   └── services/           # axios apiService, chartService
├── AdminPanel/             # Admin shell + pages (root level)
│   ├── AdminPanel.jsx      # Layout shell, sidebar, mobile drawer
│   └── adminStyles.js      # Shared admin theme classes + chart colors
├── backend/
│   ├── app.js              # Entry point (no error handler wired)
│   ├── config/environment.js  # Unused validation module
│   ├── controllers/        # 15 controllers
│   ├── models/             # 15 Mongoose models
│   ├── routes/             # 14 route files
│   ├── middlewares/        # auth, admin, errorHandler (unwired)
│   ├── scripts/            # Seed/delete utilities
│   └── utils/              # email, fileUpload, errorResponse
├── .env.example            # Frontend Vite vars (3 keys)
├── backend/.env.example    # Backend vars (comprehensive)
└── tailwind.config.js      # darkMode: 'class', semantic colors from theme.js
```

---

## Security

| Control | Status | Location |
|---------|--------|----------|
| JWT auth middleware | ✅ Present | `backend/middlewares/auth.js` |
| Admin middleware | ⚠️ Present but **not on product mutations/upload** | `backend/middlewares/adminMiddleware.js` |
| CORS whitelist | ✅ Present | `backend/app.js` lines 33–54 |
| Helmet | ⚠️ Present, CSP off | `backend/app.js` lines 56–60 |
| Env validation | ⚠️ Partial | `environment.js` unused; inline checks in `app.js`, `userController.js` |
| Input validation library | ❌ Absent | No express-validator/joi |
| Rate limiting | ❌ Absent | — |
| `.env` gitignored | ✅ Yes | `.gitignore` line 11 |
| Hardcoded secrets in code | ✅ None found | Uses env vars |
| Register admin escalation | ❌ **Vulnerable** | `userController.js:49` |
| Public image upload | ❌ **Vulnerable** | `productRoutes.js:19` |

### Backend `.env` Handling

| Aspect | Finding |
|--------|---------|
| Loading | `app.js` line 12: `dotenv.config({ path: path.resolve(__dirname, ".env") })` |
| Required vars | `MONGODB_URI` throws if missing; `JWT_SECRET` throws in `userController.js` |
| Example file | `backend/.env.example` — comprehensive |
| Centralized config | `backend/config/environment.js` — **never imported** |
| Frontend env | `.env.example`: `VITE_API_URL`, `VITE_IMAGE_URL`, `VITE_STRIPE_PUBLISHABLE_KEY` |

### Production Environment Checklist

Before deploy, configure:

- [ ] `MONGODB_URI` (production cluster)
- [ ] `JWT_SECRET` (strong random value)
- [ ] `STRIPE_SECRET_KEY` + `VITE_STRIPE_PUBLISHABLE_KEY`
- [ ] `CORS_ORIGIN` (production frontend URL)
- [ ] Email service credentials (if notifications enabled)
- [ ] Cloudinary or file storage (if moving off local uploads)

---

## Frontend

### Routing (`src/App.jsx`)

| Route group | Protection | Status |
|-------------|------------|--------|
| Admin panel routes (`/AdminPanel`, `/ProductManagement`, etc.) | `ProtectedRoute` + `requiredRole="admin"` | ✅ |
| User routes (`/Account`, `/Orders`, `/checkout`) | `ProtectedRoute` | ✅ |
| Legacy management routes | **None** | ❌ lines 439–441 |
| `/Orders` | `AboutUser` → live `UserProfile/Orders.jsx` | ✅ |

### State Management

- **AuthContext:** login/logout/register, token verification on mount, `authStatusChange` event dispatch
- **CartContext:** cart-only, memoized callbacks, syncs on token/storage changes
- **ThemeContext:** modes `light` / `dark` / `system`; persists to `localStorage` key `theme-preference`; applies `dark` class on `<html>`

### Theme System

| Layer | Status |
|-------|--------|
| Provider chain | ✅ `main.jsx`: Theme → Auth → Cart → App |
| Token definitions | ✅ `src/config/theme.js` — `lightTheme`, `darkTheme`, `semanticTokens`, `semanticClassReference` |
| Tailwind integration | ✅ `tailwind.config.js` — `darkMode: 'class'`, semantic color classes |
| Storefront coverage | ✅ Nav, Footer, Shop, product cards, SignIn/SignUp, Cart, Checkout, About, Contact, SubscribeUs |
| Admin coverage | ✅ All admin pages via `adminStyles.js` + per-page `dark:` variants |
| Secondary pages | ❌ Blog, FAQ, UserDashboard still light-only |
| Token adoption | ⚠️ Partial — checkout/auth use `primary-*`; most UI still `blue-*` |

### Admin Panel

| Feature | Status |
|---------|--------|
| Shell layout | ✅ `AdminPanel.jsx` — sidebar, content area, divider border |
| Mobile responsive | ✅ Off-canvas drawer (<768px), backdrop, Escape close |
| Theme toggle | ✅ Shared `ThemeToggle` in sidebar |
| Back to Website | ✅ Link to `/Shop` in sidebar + mobile header |
| Shared styles | ✅ `adminStyles.js` exports input/card/button/table/chart tokens |
| Chart theming | ✅ `OrdersOverview`, `LiveCharts` use `chartThemeColors` |

**Admin pages — API wiring:**

| Page | API | Notes |
|------|-----|-------|
| DashboardOverview / AdminDashboard | ✅ Live stats | Chart data from API |
| ProductManagement | ✅ CRUD | Image upload works; null description render bug |
| OrderManagement | ✅ List + status update | Eye/view button has **no handler** |
| UsersOverview | ✅ List + delete | Add User, Edit, Suspend buttons have **no handlers** |
| PromoCodeManagement | ✅ CRUD | Fully wired |
| ManageFeedback | ✅ Live API | Wired |
| SystemSettings | ✅ Save/reset | Admin/DB placeholder buttons |
| MarketingDashboard | ⚠️ Partial | Filter select non-functional; modal state unused |

### Storefront Mobile Nav

- **Missing:** `Nav.jsx` uses `hidden md:flex` for all links and search; no hamburger menu below `md` breakpoint
- **Impact:** Mobile users cannot navigate categories without direct URL entry

---

## Backend

### Routes & Middleware

- 14 route modules mounted under `/api/*`
- Admin routes generally protected with `auth` + `adminMiddleware`
- **Exceptions:** product `POST /`, `PUT /:id`, `DELETE /:id` (delete has controller-level admin check), and `POST /upload-image` (no auth at all)
- `errorHandler.js` exists but not registered in `app.js`
- No 404 catch-all route

### Controllers

- Manual validation in controllers (no shared schema library)
- Extensive `console.log` in `userController.js` (13), `orderController.js` (10)
- Product controller: inconsistent authorization — delete/update check creator or admin; add only checks authenticated

### Models & Indexes

- Well-indexed: `Order`, `Product`, `Payment`, `Return`, `Notification`, `PromoCode`, `Campaign`, `LoyaltyProgram`, `ShoppingExperience`
- `User.js`: unique username/email only; no email regex validation

---

## Database

| Model | Indexes | Notes |
|-------|---------|-------|
| `Order.js` | 4 compound indexes | Rich schema, order number post-save hook |
| `product.js` | 7 indexes | Size/color enums validated |
| `User.js` | Implicit unique on username/email | No format validation |
| Others | Comprehensive | Marketing/loyalty models may be over-engineered for current UI usage |

---

## Dev Artifacts

### `src/Pages/Orders.jsx` — Mock Data Reachability

| Check | Result |
|-------|--------|
| Imported in `App.jsx`? | **No** |
| Any import in codebase? | **No** |
| Route `/Orders` target | `AboutUser` → `UserProfile/Orders.jsx` (live API) |
| **Conclusion** | **Dead/unreachable — delete candidate** |

### console.log Counts (Critical Paths)

**Frontend (src/ + AdminPanel/, excluding node_modules):**

| File | Count |
|------|-------|
| `src/component/Checkout/Checkout.jsx` | 17 |
| `src/component/UserProfile/UserDashboard.jsx` | 17 |
| `src/services/chartService.js` | 13 |
| `AdminPanel/ProductManagement.jsx` | 13 |
| `src/services/apiService.js` | 3 (every API request) |
| Other storefront/admin files | ~15 |
| **Subtotal** | **~68** |

**Backend (controllers + app.js, excluding scripts):**

| File | Count |
|------|-------|
| `backend/controllers/userController.js` | 13 |
| `backend/controllers/orderController.js` | 10 |
| Other controllers + `app.js` | ~8 |
| **Subtotal** | **~31** |

### Other Dev Artifacts

- `backend/testStock.js`, `testProductAPI.js`, `testImageUpload.js`, `checkImages.js`, `fixImageUrls.js`
- `backend/scripts/deleteAllUsers.js`, `deleteCustomers.js`, `populateSampleData.js`
- **No automated tests** — no `*.test.js` or `*.spec.js` found; backend `npm test` is placeholder

---

## Build / Deploy Readiness

| Item | Status | Details |
|------|--------|---------|
| Frontend `npm run build` | ✅ Pass | Verified Aug 13, 2026 — 2686 modules, 36.4s |
| JS bundle size | ⚠️ Warning | 1,182 KB minified (gzip 312 KB); chunk >500 KB warning |
| CSS bundle | ✅ | 76.8 KB (gzip 13.3 KB) |
| Backend `npm start` | ✅ | `node app.js` on port 5000 |
| Frontend `.env.example` | ✅ | 3 vars |
| Backend `.env.example` | ✅ | Comprehensive |
| `.gitignore` | ✅ | Covers `.env`, `node_modules`, `dist` |
| CI/CD | ❌ | Not found |
| Docker | ❌ | Not found |
| Backend tests | ❌ | `echo "Error: no test specified"` |
| Vite production config | ⚠️ | Minimal — no `manualChunks` or bundle analyzer |

### Bundle Size Concerns

- `@mui/material` + `@emotion/*` + `@toolpad/core` + `@headlessui/react` + Tailwind overlap
- Three icon libraries: `react-icons`, `lucide-react`, `react-feather`
- `bcryptjs`, `jsonwebtoken` incorrectly in frontend dependencies
- No code splitting configured in `vite.config.js`

---

## Functional Verification Checklist

Manual smoke-test results from audit pass:

| Flow | Result | Notes |
|------|--------|-------|
| Dev server start (`npm run dev`) | ✅ | Port 5173 |
| Production build | ✅ | See above |
| Theme toggle (storefront) | ✅ | Light/dark/system persist |
| Theme toggle (admin) | ✅ | Sidebar toggle works |
| Sign up / Sign in | ✅ | Auth context wired |
| Browse products (Men/Women/Child) | ✅ | Filters + dark mode |
| Add to cart / checkout | ⚠️ | Works; heavy console.log; Stripe needs test keys |
| Admin product CRUD | ✅ | UI works; backend RBAC gap remains |
| Admin orders status update | ✅ | Eye button non-functional |
| Admin user delete | ✅ | Edit/Suspend/Add User stubs |
| About / Contact / Subscribe | ✅ | Dark mode applied |
| Mobile storefront nav | ❌ | No hamburger menu |
| Blog / FAQ / UserDashboard dark mode | ❌ | Light-only |

---

## Recommendations — Prioritized for Production Deploy

### P0 — Block release (1–2 days)

1. Add `adminMiddleware` to product mutation routes and image upload
2. Strip `role` from public register; admin via seed script only
3. Protect or remove unprotected management routes in `App.jsx`
4. Register `errorHandler` + 404 handler in `app.js`
5. Remove `console.log(req.body)` from register; strip checkout/apiService debug logs
6. Configure production environment variables

### P1 — Security hardening (3–5 days)

7. Import `environment.js` as single env source in `app.js`
8. Add rate limiting on auth endpoints
9. Enable Helmet CSP (with Stripe/script allowances)
10. Guard dev payment skip with explicit env flag (`VITE_ALLOW_DEV_PAYMENT=false`)
11. Replace hardcoded `localhost:5000` in Nav with `VITE_IMAGE_URL`

### P2 — UX / quality (1 week)

12. Add mobile hamburger nav to storefront `Nav.jsx`
13. Gate `ProtectedRoute` on `isLoading` to prevent flash redirect
14. Wire or hide admin stub buttons (UsersOverview, OrderManagement Eye, SystemSettings)
15. Fix `ProductManagement` null description render (`product.description?.substring(...)`)
16. Add dark mode to Blog, FAQ, UserDashboard
17. Delete dead `src/Pages/Orders.jsx`
18. Standardize route paths to lowercase kebab-case

### P3 — Tech debt (ongoing)

19. Migrate `blue-*` → `primary-*` / semantic tokens across storefront
20. Consolidate icon libraries; remove unused MUI/Toolpad
21. Remove `bcryptjs`/`jsonwebtoken` from frontend `package.json`
22. Add `manualChunks` in Vite for route-based code splitting
23. Rename typo folders/files; merge `component/` and `components/`
24. Add basic integration tests (auth, product CRUD, checkout)
25. Move backend test/script files to `backend/dev/` or document as dev-only

---

## Tech Debt Inventory

| Category | Items |
|----------|-------|
| **Dead code** | `src/Pages/Orders.jsx`, unused `environment.js` |
| **Duplicate patterns** | Cart totals (TotalBill + Checkout); profile fetch (Account + AuthContext) |
| **Naming debt** | `Coustom*`, `Crad`, `Carosouls`, `Subscribe Page/` |
| **Structure debt** | `component/` vs `components/`, `AdminPanel/` at root, `Pages/` PascalCase |
| **Doc debt** | README claims features not implemented |
| **Test debt** | Zero automated tests |
| **Logging debt** | ~68 frontend + ~31 backend console.logs in hot paths |
| **Security debt** | Product RBAC, public upload, admin self-register, localStorage JWT |
| **Performance debt** | No code splitting, 3 icon libs, MUI+Tailwind overlap, 1.18 MB bundle |
| **Theme debt** | Tokens defined; ~5% primary adoption vs blue; 3 secondary pages light-only |
| **Admin UI debt** | Stub buttons on Users, Orders view, SystemSettings placeholders |

---

## Change Log (Audit Revisions)

| Date | Change |
|------|--------|
| Aug 13, 2026 (initial) | Frontend-only audit on `optimizeCode` branch |
| Aug 13, 2026 (revision) | Full MERN audit post theme rollout; build verified; go/no-go added; admin/storefront theme status updated |

---

*End of MERN stack audit report.*
