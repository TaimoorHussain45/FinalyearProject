import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Shop from "./Pages/Shop";
import { useCart } from "./Context/CartContext";
import "./App.css";
import Nav from "./component/NavBar/Nav";
import Women from "./Pages/Women";
import Child from "./Pages/Child";
import OurProducts from "./Pages/OurProducts"; // ✅ Import the component
import ProductDetails from "./component/AboutProduct/ProductDetails";
import FirstCard from "./component/Card/FirstCard";
import Men from "./Pages/Men";
import Cart from "./component/AddToCart/Cart";
import Footer from "./component/Footer/Footer";
import SignIn from "./component/Login/SignIn";
import SignUp from "./component/Login/SignUp";
import HeaderBanner from "./component/Login/HeaderBanner";
import AboutUser from "./component/UserProfile/AboutUser";
import Checkout from "./component/Checkout/Checkout";
import OrderConfirmation from "./component/Checkout/OrderConfirmation";
import CustomerSupport from "./Pages/CustomerSupport";
import About from "./Pages/About";
import Account from "./Pages/Account";
import Orders from "./Pages/Orders";
import Payments from "./Pages/Payments";
import ManageDeliveries from "./Pages/ManageDeliveries";
import FreeEbooks from "./Pages/FreeEbooks";
import DevelopmentTutorial from "./Pages/DevelopmentTutorial";
import Blog from "./Pages/Blog";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";
import VerifyEmail from "./Pages/VerifyEmail";
import ResendVerification from "./Pages/ResendVerification";
import OrderManagement from "./Pages/OrderManagement";
import InventoryManagement from "./Pages/InventoryManagement";
import PaymentManagement from "./Pages/PaymentManagement";
import MarketingDashboard from "./Pages/MarketingDashboard";
import YouTubePlaylist from "./Pages/YouTubePlaylist";

// Admin panel imports
import AdminPanel from "../AdminPanel/AdminPanel";
import DashboardOverview from "../AdminPanel/DashboardOverview";
import ProductManagement from "../AdminPanel/ProductManagement";
import AdminOrderManagement from "../AdminPanel/OrderManagement";
import OrdersOverview from "../AdminPanel/OrdersOverview";
import SystemSettings from "../AdminPanel/SystemSettings";
import ManageFeedback from "../AdminPanel/ManageFeedback";
import PromoCodeManagement from "../AdminPanel/PromoCodeManagement";
import { UsersOverview } from "../AdminPanel/UsersOverview";
import { AllProducts } from "./constant/data";

const AppContent = () => {
  const location = useLocation();
  const { isAuthenticated } = useCart();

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
      {/* Show HeaderBanner only when not on admin routes AND user is NOT logged in */}
      {!isAdminRoute && !isAuthenticated && <HeaderBanner />}

      <div className="bg-white dark:bg-gray-900 min-h-screen">
        {!isAdminRoute && <Nav />}

        <Routes>
          {/* Admin Panel Routes */}
          <Route
            path="/AdminPanel"
            element={<Navigate to="/DashboardOverview" replace />}
          />
          <Route
            path="/DashboardOverview"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <DashboardOverview />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/ProductManagement"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <ProductManagement />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/OrderManagement"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <AdminOrderManagement />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/OrdersOverview"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <OrdersOverview />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/PromoCodeManagement"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <PromoCodeManagement />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/SystemSettings"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <SystemSettings />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/ManageFeedback"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <ManageFeedback />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/UsersManagement"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <UsersOverview />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />
          <Route
            path="/MarketingDashboard"
            element={
              localStorage.getItem("token") && localStorage.getItem("userRole") === 'admin' ? (
                <AdminPanel>
                  <MarketingDashboard />
                </AdminPanel>
              ) : (
                <Navigate to="/SignIn" replace />
              )
            }
          />

          {/* User Routes */}
          <Route path="/" element={<Navigate to="/Shop" replace />} />
          <Route path="/Shop" element={<Shop />} />
          <Route path="/products" element={<OurProducts />} />

          <Route path="/Men" element={<Men />} />
          <Route path="/Women" element={<Women />} />
          <Route path="/Child" element={<Child />} />
          <Route path="/FirstCard" element={<FirstCard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
          <Route path="/DashboardSection" element={<AboutUser />} />
          <Route path="/Orders" element={<AboutUser />} />
          <Route path="/Reviews" element={<AboutUser />} />
          <Route path="/Wishlist" element={<AboutUser />} />
          <Route path="/contact" element={<CustomerSupport />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/productDetails/:productId"
            element={<ProductDetails />}
          />
          <Route 
            path="/SignIn" 
            element={
              localStorage.getItem("token") ? (
                <Navigate to={localStorage.getItem("userRole") === 'admin' ? "/DashboardOverview" : "/Shop"} replace />
              ) : (
                <SignIn />
              )
            } 
          />
          <Route 
            path="/SignUp" 
            element={
              localStorage.getItem("token") ? (
                <Navigate to={localStorage.getItem("userRole") === 'admin' ? "/DashboardOverview" : "/Shop"} replace />
              ) : (
                <SignUp />
              )
            } 
          />
          <Route path="/Account" element={<Account />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/Payments" element={<Payments />} />
          <Route path="/ManageDeliveries" element={<ManageDeliveries />} />
          <Route path="/CustomerSupport" element={<CustomerSupport />} />
          <Route path="/FreeEbooks" element={<FreeEbooks />} />
          <Route path="/DevelopmentTutorial" element={<DevelopmentTutorial />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/userDashboard" element={<AboutUser />} />
          
          {/* Authentication Routes */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/resend-verification" element={<ResendVerification />} />
          <Route path="/order-management" element={<OrderManagement />} />
          <Route path="/inventory-management" element={<InventoryManagement />} />
          <Route path="/payment-management" element={<PaymentManagement />} />
        <Route path="/marketing-dashboard" element={<MarketingDashboard />} />
          <Route path="/YouTubePlaylist" element={<YouTubePlaylist />} />
          
          {/* Catch-all route - redirect to Shop */}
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
