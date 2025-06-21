import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { CgProfile } from "react-icons/cg";
import { IoSearch } from "react-icons/io5";
import { LuShoppingCart } from "react-icons/lu";
import { useCart } from "../../Context/CartContext";
import CoustomCard from "../Card/CoustomCard";
import AboutUser from "../UserProfile/AboutUser";

const Nav = ({
  setText,
  text,
  allProducts,
  setAllProducts,
  input,
  setinput,
  originalProducts,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bool, setbool] = useState(false);
  const dropdownRef = useRef(null);
  const { cartItems } = useCart();

  const navigation = [
    { name: "Shop", href: "/Shop" },
    { name: "Men", href: "/Men" },
    { name: "Women", href: "/Women" },
    { name: "Child", href: "/Child" },
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setinput(value);
    setText(value);

    if (value === "") {
      setAllProducts(originalProducts);
    } else {
      const filtered = originalProducts.filter((element) =>
        element.title.toLowerCase().includes(value.toLowerCase())
      );
      setAllProducts(filtered);
    }
  };

  // ✅ Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setbool(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header>
      <nav
        aria-label="Global"
        className="flex items-center justify-around mx-5 p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <h1 className="font-bold text-[32px] leading-none tracking-normal">
            SHOP.CO
          </h1>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-12 me-50">
          <ul className="flex gap-x-5 mt-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-bold"
                      : "hover:font-bold hover:underline"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <div className="relative me-2">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-[520px] bg-[#F0F0F0] px-10 py-3 rounded-full"
              value={input}
              onChange={handleSearchChange}
            />
            <div className="absolute inset-y-0 pl-3 flex items-center pointer-events-none">
              <IoSearch className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="flex mt-5 justify-between gap-8 ms-4">
            <div className="relative">
              <Link to="/cart">
                <LuShoppingCart />
              </Link>
              <div className="absolute -top-2 -right-5 w-[22px] h-[22px] flex justify-center items-center rounded-xl bg-red-800 text-white text-xs">
                {cartItems.length}
              </div>
            </div>

            {/* ✅ Profile Dropdown with fade animation and click outside close */}
            <div className="relative" ref={dropdownRef}>
              <CgProfile
                className="text-xl cursor-pointer"
                onClick={() => setbool(!bool)}
              />
              {bool && (
                <div className="absolute right-0 mt-2 z-50 w-64 bg-white border border-gray-200 rounded-lg shadow-lg animate-fade-in">
                  <AboutUser />
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-50 bg-black/25" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flow-root">
            <div className="my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>

              <div className="py-6 space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for products..."
                    className="w-full bg-[#F0F0F0] px-10 py-3 rounded-full"
                  />
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <IoSearch className="h-5 w-5 text-gray-400" />
                  </div>
                </div>

                <div className="flex justify-center gap-8 pt-4">
                  <div className="relative">
                    <Link to="/cart">
                      <LuShoppingCart />
                    </Link>
                    <div className="absolute -top-2 -right-5 w-[22px] h-[22px] flex justify-center items-center rounded-xl bg-red-800 text-white text-xs">
                      {cartItems.length}
                    </div>
                  </div>

                  <div className="relative" ref={dropdownRef}>
                    <CgProfile
                      className="text-xl cursor-pointer"
                      onClick={() => setbool(!bool)}
                    />
                    {bool && (
                      <div className="absolute right-0 mt-2 z-50 w-64 bg-white border border-gray-200 rounded-lg shadow-lg animate-fade-in">
                        <AboutUser />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Nav;
