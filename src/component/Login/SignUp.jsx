import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [text, setText] = useState({ Name: "", Email: "", Password: "" });
  const [formError, setFormError] = useState({});
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setText((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const onSignup = (e) => {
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

    if (Object.keys(newErrors).length === 0) {
      alert("Account Created Successfully!");
      setText({ Name: "", Email: "", Password: "" });
    }
  };

  return (
    <div className="grid place-content-center">
      <div className="border border-[#0000001A] rounded-[20px] py-5  px-6 w-80 shadow">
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
