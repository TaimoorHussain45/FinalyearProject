import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineFacebook } from "react-icons/md";
import { BASE_URL, Routes } from "../../constant/api";
import { lime } from "@mui/material/colors";
import { redirect, useNavigate } from "react-router-dom";

const SignIn = () => {
  const [text, setText] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState({});
  const [response, setResponse] = useState(null);
  const navigate = useNavigate();
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setText((prev) => ({ ...prev, [name]: value }));
  };

  const getToken = async () => {
    try {
      const token = localStorage.getItem("token");
      console.log("loginToken", token);
      // if (token) {
      navigate("/Shop");
      // }
    } catch (error) {
      console.log("errorerrorerrorerror", error);
    }
  };

  useEffect(() => {
    getToken();
  }, []);

  const onSignIn = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!text.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(text.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!text.password) {
      newErrors.password = "Password is required";
    } else if (text.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setFormError(newErrors);
    // const formData = new FormData();
    // formData.append("email", text.email);
    // formData.append("password", text.password);
    const payload = {
      email: text.email,
      password: text.password,
    };

    try {
      const res = await fetch(BASE_URL + Routes.LOGIN, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // Tells backend to expect JSON
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      console.log("Login Data", data);

      if (!res.ok) {
        setFormError({ general: data.message || "Login failed" });
      } else {
        setResponse(data);
        alert("Logged in successfully!");
        setText({ email: "", password: "" });
        localStorage.setItem("token", data.token);
        navigate("/Shop");
      }
    } catch (err) {
      console.log("error", err);
    }
    console.log(text);
    const token = localStorage.getItem("token");
    console.log("Token from localStorage:", token);
  };

  return (
    <div className="grid place-content-center">
      <div className="border border-[#0000001A] rounded-[20px] py-5 px-6 m-5 w-80 shadow">
        <h1 className="font-bold text-2xl">Sign in</h1>
        <form onSubmit={onSignIn}>
          {/* Email Field */}
          <div className="mt-5">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={text.email}
              onChange={handleChange}
              className="border border-[#0000001A] w-[90%] py-1 rounded-sm mt-1"
            />
            {formError.email && (
              <p className="text-red-600 text-sm mt-1">{formError.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mt-5">
            <label htmlFor="password">Password</label>
            <div className="relative w-[90%] mt-1">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={text.password}
                onChange={handleChange}
                className="border border-[#0000001A] w-full py-1 rounded-sm pr-8"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute top-1/2 right-2 transform -translate-y-1/2"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
            {formError.password && (
              <p className="text-red-600 text-sm mt-1">{formError.password}</p>
            )}
          </div>

          {/* General Error */}
          {formError.general && (
            <p className="text-red-600 text-sm mt-4">{formError.general}</p>
          )}

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              className="bg-black text-white w-[90%] py-1 rounded-sm"
            >
              Sign In
            </button>
          </div>

          {/* OR Divider */}
          <div className="flex mt-5 items-center">
            <hr className="border border-[#0000001A] w-[40%]" />
            <p className="mx-1">or</p>
            <hr className="border border-[#0000001A] w-[40%]" />
          </div>

          {/* Google Sign In */}
          <div className="border border-[#0000001A] mt-5 w-[90%] py-1 rounded-sm">
            <button type="button" className="flex justify-evenly px-2 gap-3">
              <FcGoogle className="mt-1" />
              Sign in with Google
            </button>
          </div>

          {/* Facebook Sign In */}
          <div className="border border-[#0000001A] mt-5 w-[90%] py-1 rounded-sm">
            <button type="button" className="flex justify-evenly px-2 gap-4">
              <MdOutlineFacebook className="mt-1" />
              Sign in with Facebook
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
