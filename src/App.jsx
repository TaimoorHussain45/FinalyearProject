import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

// ============================================
// CORE IMPORTS
// ============================================
import "./App.css";

// ============================================
// CONTEXT & HOOKS
// ============================================
import { useAuth } from "./Context/AuthContext";

// ============================================
// LAYOUT COMPONENTS
// ============================================
import Nav from "./component/NavBar/Nav";
import Footer from "./component/Footer/Footer";
import HeaderBanner from "./component/Login/HeaderBanner";
import AdminPanel from "../AdminPanel/AdminPanel";

// ============================================
// PAGE COMPONENTS
// ============================================
import Shop from "./Pages/Shop";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Child from "./Pages/Child";
import OurProducts from "./Pages/OurProducts";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import CustomerSupport from "./Pages/CustomerSupport";
import Features from "./Pages/Features";
import DeliveryDetails from "./Pages/DeliveryDetails";
import TermsConditions from "./Pages/TermsConditions";
import PrivacyPolicy from "./Pages/PrivacyPolicy";

// ============================================
// AUTH PAGES
// ============================================
import SignIn from "./component/Login/SignIn";
import SignUp from "./component/Login/SignUp";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";

// ============================================
// PRODUCT & CART
// ============================================
import ProductDetails from "./component/AboutProduct/ProductDetails";
import FirstCard from "./component/Card/FirstCard";
import Cart from "./component/AddToCart/Cart";

// ============================================
// CHECKOUT & ORDERS
// ============================================
import Checkout from "./component/Checkout/Checkout";
import OrderConfirmation from "./component/Checkout/OrderConfirmation";

// ============================================
// USER DASHBOARD
// ============================================
import AboutUser from "./component/UserProfile/AboutUser";
import Account from "./Pages/Account";
import Payments from "./Pages/Payments";
import ManageDeliveries from "./Pages/ManageDeliveries";

// ============================================
// ADMIN PANEL COMPONENTS
// ============================================
import DashboardOverview from "../AdminPanel/DashboardOverview";
import ProductManagement from "../AdminPanel/ProductManagement";
import AdminOrderManagement from "../AdminPanel/OrderManagement";
import OrdersOverview from "../AdminPanel/OrdersOverview";
import SystemSettings from "../AdminPanel/SystemSettings";
import ManageFeedback from "../AdminPanel/ManageFeedback";
import PromoCodeManagement from "../AdminPanel/PromoCodeManagement";
import { UsersOverview } from "../AdminPanel/UsersOverview";
import MarketingDashboard from "./Pages/MarketingDashboard";

// ============================================
// OTHER MANAGEMENT PAGES
// ============================================
import OrderManagement from "./Pages/OrderManagement";
import InventoryManagement from "./Pages/InventoryManagement";
import PaymentManagement from "./Pages/PaymentManagement";

// ============================================
// PROTECTED ROUTE COMPONENT
// ============================================
const ProtectedRoute = ({ element, requiredRole = null }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/SignIn" replace />;
  if (requiredRole && user?.role !== requiredRole) return <Navigate to="/Shop" replace />;
  return element;
};

// ============================================
// APP CONTENT COMPONENT
// ============================================
const AppContent = () => {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  // Admin route paths for conditional rendering
  const adminRoutes = [
    "/AdminPanel",
    "/DashboardOverview",
    "/ProductManagement",
    "/OrderManagement",
    "/OrdersOverview",
    "/SystemSettings",
    "/ManageFeedback",
    "/PromoCodeManagement",
    "/UsersManagement",
    "/MarketingDashboard",
  ];

  const isAdminRoute = adminRoutes.includes(location.pathname);

  return (
    <>
      {!isAdminRoute && !isAuthenticated && <HeaderBanner />}

      <div className="bg-white dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
        {!isAdminRoute && <Nav />}

        <Routes>
          {/* ========================================
              ADMIN ROUTES (Protected - Role: Admin)
              ======================================== */}
          
          {/* Admin Panel Redirect */}
          <Route
            path="/AdminPanel"
            element={<Navigate to="/DashboardOverview" replace />}
          />

          {/* Dashboard Overview */}
          <Route
            path="/DashboardOverview"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <DashboardOverview />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Product Management */}
          <Route
            path="/ProductManagement"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <ProductManagement />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Order Management */}
          <Route
            path="/OrderManagement"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <AdminOrderManagement />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Orders Overview */}
          <Route
            path="/OrdersOverview"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <OrdersOverview />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Promo Code Management */}
          <Route
            path="/PromoCodeManagement"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <PromoCodeManagement />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* System Settings */}
          <Route
            path="/SystemSettings"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <SystemSettings />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Feedback Management */}
          <Route
            path="/ManageFeedback"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <ManageFeedback />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Users Management */}
          <Route
            path="/UsersManagement"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <UsersOverview />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* Marketing Dashboard */}
          <Route
            path="/MarketingDashboard"
            element={
              <ProtectedRoute
                element={
                  <AdminPanel>
                    <MarketingDashboard />
                  </AdminPanel>
                }
                requiredRole="admin"
              />
            }
          />

          {/* ========================================
              PROTECTED USER ROUTES (Authenticated Only)
              ======================================== */}

          {/* User Dashboard/Account */}
          <Route
            path="/Account"
            element={<ProtectedRoute element={<Account />} />}
          />

          {/* User Orders */}
          <Route
            path="/Orders"
            element={<ProtectedRoute element={<AboutUser />} />}
          />

          {/* User Payments */}
          <Route
            path="/Payments"
            element={<ProtectedRoute element={<Payments />} />}
          />

          {/* Checkout */}
          <Route
            path="/checkout"
            element={<ProtectedRoute element={<Checkout />} />}
          />

          {/* Manage Deliveries */}
          <Route
            path="/ManageDeliveries"
            element={<ProtectedRoute element={<ManageDeliveries />} />}
          />

          {/* User Dashboard Section */}
          <Route
            path="/DashboardSection"
            element={<ProtectedRoute element={<AboutUser />} />}
          />

          {/* User Dashboard (Alternative Route) */}
          <Route
            path="/userDashboard"
            element={<ProtectedRoute element={<AboutUser />} />}
          />

          {/* Order Confirmation (After Purchase) */}
          <Route
            path="/order-confirmation/:orderId"
            element={<ProtectedRoute element={<OrderConfirmation />} />}
          />

          {/* ========================================
              AUTHENTICATION ROUTES (Redirect if Logged In)
              ======================================== */}

          {/* Sign In */}
          <Route
            path="/SignIn"
            element={
              isAuthenticated ? (
                <Navigate
                  to={
                    user?.role === 'admin'
                      ? "/DashboardOverview"
                      : "/Shop"
                  }
                  replace
                />
              ) : (
                <SignIn />
              )
            }
          />

          {/* Sign Up */}
          <Route
            path="/SignUp"
            element={
              isAuthenticated ? (
                <Navigate
                  to={
                    user?.role === 'admin'
                      ? "/DashboardOverview"
                      : "/Shop"
                  }
                  replace
                />
              ) : (
                <SignUp />
              )
            }
          />

          {/* Forgot Password */}
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Reset Password */}
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* ========================================
              PUBLIC ROUTES (Shop & Categories)
              ======================================== */}

          {/* Home - Redirect to Shop */}
          <Route path="/" element={<Navigate to="/Shop" replace />} />

          {/* Shop */}
          <Route path="/Shop" element={<Shop />} />

          {/* All Products */}
          <Route path="/products" element={<OurProducts />} />

          {/* Categories */}
          <Route path="/Men" element={<Men />} />
          <Route path="/Women" element={<Women />} />
          <Route path="/Child" element={<Child />} />

          {/* Product Details */}
          <Route path="/productDetails/:productId" element={<ProductDetails />} />

          {/* ========================================
              CART & SHOPPING
              ======================================== */}

          {/* Shopping Cart */}
          <Route path="/cart" element={<Cart />} />

          {/* First Card (Component/Feature) */}
          <Route path="/FirstCard" element={<FirstCard />} />

          {/* ========================================
              INFORMATIONAL ROUTES (Public)
              ======================================== */}

          {/* About Us */}
          <Route path="/about" element={<About />} />

          {/* Company & info pages */}
          <Route path="/Features" element={<Features />} />
          <Route path="/DeliveryDetails" element={<DeliveryDetails />} />
          <Route path="/TermsConditions" element={<TermsConditions />} />
          <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />

          {/* Blog */}
          <Route path="/Blog" element={<Blog />} />

          {/* Customer Support */}
          <Route path="/contact" element={<CustomerSupport />} />
          <Route path="/CustomerSupport" element={<CustomerSupport />} />

          {/* ========================================
              MANAGEMENT ROUTES (Review & Organize)
              ======================================== */}

          {/* Note: These routes should be reviewed - consider consolidating
              or moving to admin panel if they are admin-only */}
          <Route
            path="/order-management"
            element={
              <ProtectedRoute element={<OrderManagement />} requiredRole="admin" />
            }
          />
          <Route
            path="/inventory-management"
            element={
              <ProtectedRoute element={<InventoryManagement />} requiredRole="admin" />
            }
          />
          <Route
            path="/payment-management"
            element={
              <ProtectedRoute element={<PaymentManagement />} requiredRole="admin" />
            }
          />

          {/* Legacy Routes - Consider cleanup */}
          <Route path="/Reviews" element={<AboutUser />} />
          <Route path="/Wishlist" element={<AboutUser />} />

          {/* ========================================
              CATCH-ALL ROUTE (404 Handler)
              ======================================== */}
          <Route path="*" element={<Navigate to="/Shop" replace />} />
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
    </>
  );
};
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
