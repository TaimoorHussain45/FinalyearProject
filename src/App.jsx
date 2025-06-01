import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Shop from "./Pages/Shop";
import { useCart } from "./Context/CartContext";
import "./App.css";
import Nav from "./component/NavBar/Nav";
import Women from "./Pages/Women";
import Child from "./Pages/Child";
import ProductDetails from "./component/AboutProduct/ProductDetails";
import FirstCard from "./component/Card/FirstCard";
import Men from "./Pages/Men";
import Cart from "./component/AddToCart/Cart";
import Footer from "./component/Footer/Footer";
import SignIn from "./component/Login/SignIn";
import SignUp from "./component/Login/SignUp";
import HeaderBanner from "./component/Login/HeaderBanner";
import { AllProducts } from "./constant/data";
import SideBar from "./component/AdminPanel/SideBar";

function App() {
  const { isCartOpen } = useCart();
  const [text, setText] = useState();
  const [input, setinput] = useState("");
  const [allProducts, setAllProducts] = useState(AllProducts);
  const [originalProducts, setOriginalProducts] = useState(AllProducts);

  return (
    <Router>
      <HeaderBanner />

      <div className="bg-white dark:bg-gray-900 min-h-screen ">
        <Nav
          text={text}
          setText={setText}
          input={input}
          setinput={setinput}
          allProducts={allProducts}
          setAllProducts={setAllProducts}
          originalProducts={originalProducts}
        />
        <SideBar />
        <Routes>
          <Route path="/" element={<Shop allProducts={allProducts} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Shop" element={<Shop allProducts={allProducts} />} />
          <Route path="/Men" element={<Men allProducts={allProducts} />} />
          <Route path="/Women" element={<Women />} />
          <Route path="/Child" element={<Child />} />
          <Route path="/FirstCard" element={<FirstCard />} />
          <Route
            path="/productDetails/:productId"
            element={<ProductDetails />}
          />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/SignUp" element={<SignUp />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
