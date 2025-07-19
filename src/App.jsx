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
import DashboardSection from "./component/UserProfile/DashboardSection";
import Orders from "./component/UserProfile/Orders";
import Reviews from "./component/UserProfile/Reviews";
import Wishlist from "./component/UserProfile/Wishlist";

// Admin panel imports
import AdminPanel from "../AdminPanel/AdminPanel";
import DashboardOverview from "../AdminPanel/DashboardOverview";
import ProductManagement from "../AdminPanel/ProductManagement";
import OrderManagement from "../AdminPanel/OrderManagement";
import OrdersOverview from "../AdminPanel/OrdersOverview";
import SystemSettings from "../AdminPanel/SystemSettings";
import ManageFeedback from "../AdminPanel/ManageFeedback";
import { AllProducts } from "./constant/data";

const AppContent = () => {
  const location = useLocation();

  const adminRoutes = [
    "/AdminPanel",
    "/DashboardOverview",
    "/ProductManagement",
    "/OrderManagement",
    "/OrdersOverview",
    "/SystemSettings",
    "/ManageFeedback",
  ];

  const isAdminRoute = adminRoutes.includes(location.pathname);
  const token = localStorage.getItem("token");

  return (
    <>
      {/* Show HeaderBanner only when not on admin routes AND user is NOT logged in */}
      {!isAdminRoute && !token && <HeaderBanner />}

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
              <AdminPanel>
                <DashboardOverview />
              </AdminPanel>
            }
          />
          <Route
            path="/ProductManagement"
            element={
              <AdminPanel>
                <ProductManagement />
              </AdminPanel>
            }
          />
          <Route
            path="/OrderManagement"
            element={
              <AdminPanel>
                <OrderManagement />
              </AdminPanel>
            }
          />
          <Route
            path="/OrdersOverview"
            element={
              <AdminPanel>
                <OrdersOverview />
              </AdminPanel>
            }
          />
          <Route
            path="/SystemSettings"
            element={
              <AdminPanel>
                <SystemSettings />
              </AdminPanel>
            }
          />
          <Route
            path="/ManageFeedback"
            element={
              <AdminPanel>
                <ManageFeedback />
              </AdminPanel>
            }
          />

          {/* User Routes */}
          <Route path="/" element={<Shop />} />
          <Route path="/Shop" element={<Shop />} />
          <Route path="/OurProducts" element={<OurProducts />} />

          <Route path="/Men" element={<Men />} />
          <Route path="/Women" element={<Women />} />
          <Route path="/Child" element={<Child />} />
          <Route path="/FirstCard" element={<FirstCard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/DashboardSection" element={<DashboardSection />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/Reviews" element={<Reviews />} />
          <Route path="/Wishlist" element={<Wishlist />} />
          <Route
            path="/productDetails/:productId"
            element={<ProductDetails />}
          />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/SignUp" element={<SignUp />} />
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
