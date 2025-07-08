import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { BASE_URL, Routes } from "../../constant/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [text, setText] = useState({ Name: "", Email: "", Password: "" });
  const [formError, setFormError] = useState({});
  const [response, setResponse] = useState(null);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setText((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const onSignup = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!text.Name) newErrors.Name = "User name is required";
    if (!text.Email) {
      newErrors.Email = "Email is required";
    } else if (!emailRegex.test(text.Email)) {
      newErrors.Email = "Please enter a valid email address.";
    }

    if (!text.Password) {
      newErrors.Password = "Password is required";
    } else if (text.Password.length < 8) {
      newErrors.Password = "Password must be at least 8 characters.";
    }

    setFormError(newErrors);

    // Only proceed if no validation errors
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      username: text.Name,
      email: text.Email,
      password: text.Password,
    };

    try {
      const res = await fetch(BASE_URL + Routes.REGISTER, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        method: "POST",
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMessage = data.message || "Sign up failed";
        setFormError({ general: errorMessage });
        toast.error(errorMessage);
      } else {
        toast.success("Account Created Successfully!");
        setResponse(data);
        setText({ Name: "", Email: "", Password: "" });
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: text.Name,
            email: text.Email,
            token: data.token,
          })
        );

        navigate("/SignIn");
        console.log(
          "Stored user data:",
          JSON.parse(localStorage.getItem("user"))
        );
      }
    } catch (err) {
      console.log("error", err);
      toast.error("Something went wrong. Please try again.");
      setFormError({ general: "Something went wrong. Please try again." });
    }
  };

  return (
    <div className="grid place-content-center">
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className="border border-[#0000001A] rounded-[20px] py-5 px-6 w-80 shadow">
        <h1 className="font-bold text-2xl">Sign Up</h1>
        <form onSubmit={onSignup}>
          <div className="mt-5">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="Name"
              value={text.Name}
              onChange={handleChange}
              className="border border-[#0000001A] w-[90%] py-1 rounded-sm mt-1"
            />
            {formError.Name && (
              <p className="text-red-600 text-sm mt-1">{formError.Name}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              name="Email"
              value={text.Email}
              onChange={handleChange}
              className="border border-[#0000001A] w-[90%] py-1 rounded-sm mt-1"
            />
            {formError.Email && (
              <p className="text-red-600 text-sm mt-1">{formError.Email}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="password">Password</label>
            <div className="relative w-[90%] mt-1">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="Password"
                value={text.Password}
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
            {formError.Password && (
              <p className="text-red-600 text-sm mt-1">{formError.Password}</p>
            )}
          </div>

          <div className="mt-8">
            <button
              type="submit"
              className="bg-black text-white w-[90%] py-1 rounded-sm"
            >
              Create Account
            </button>
          </div>

          <div className="flex mt-5 items-center">
            <p>
              Already have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => navigate("/SignIn")}
              >
                Sign In
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
