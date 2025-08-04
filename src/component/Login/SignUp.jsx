import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { authService } from "../../services/apiService";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [text, setText] = useState({ Name: "", Email: "", Password: "", role: "user" });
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

    if (!text.role) {
      newErrors.role = "Please select a role";
    }

    setFormError(newErrors);

    // Only proceed if no validation errors
    if (Object.keys(newErrors).length > 0) return;

    const userData = {
      username: text.Name,
      email: text.Email,
      password: text.Password,
      role: text.role,
    };

    try {
      const data = await authService.register(userData);
      toast.success("Account Created Successfully! Please check your email to verify your account.");
      setResponse(data);
      setText({ Name: "", Email: "", Password: "", role: "user" });
      
      // Don't store user data or navigate immediately - wait for email verification
      // localStorage.setItem(
      //   "user",
      //   JSON.stringify({
      //     name: text.Name,
      //     email: text.Email,
      //     token: data.token,
      //   })
      // );

      navigate("/SignIn");
      console.log("Registration successful, email verification required");
    } catch (err) {
      // Error is already handled by the service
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
        <p className="text-sm text-gray-600 mt-2 mb-4">
          After registration, you'll need to verify your email address before you can sign in.
        </p>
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
            <label htmlFor="email">Email</label>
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
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="Password"
                value={text.Password}
                onChange={handleChange}
                className="border border-[#0000001A] w-[90%] py-1 rounded-sm mt-1 pr-8"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formError.Password && (
              <p className="text-red-600 text-sm mt-1">{formError.Password}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="role">Register as</label>
            <select
              id="role"
              name="role"
              value={text.role}
              onChange={handleChange}
              className="border border-[#0000001A] w-[90%] py-1 rounded-sm mt-1"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {formError.role && (
              <p className="text-red-600 text-sm mt-1">{formError.role}</p>
            )}
          </div>

          {formError.general && (
            <p className="text-red-600 text-sm mt-2">{formError.general}</p>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-2 px-4 rounded-md mt-5 hover:bg-gray-800 transition-colors"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/SignIn" className="font-medium text-blue-600 hover:text-blue-500">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
