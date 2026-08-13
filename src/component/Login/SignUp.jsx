import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { authService } from "../../services/apiService";
import { withInFlightGuard } from "../../utils/inFlightGuard";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [text, setText] = useState({ Name: "", Email: "", Password: "" });
  const [formError, setFormError] = useState({});
  const [response, setResponse] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

    if (isSubmitting) return;

    const userData = {
      username: text.Name,
      email: text.Email,
      password: text.Password,
      role: "user", // Default to user role
    };

    setIsSubmitting(true);
    try {
      const { skipped } = await withInFlightGuard('auth-register', async () => {
        const data = await authService.register(userData);
        
        toast.success("Account created successfully! You can now sign in.");
        setText({ Name: "", Email: "", Password: "" });
        
        navigate("/SignIn");
        
        setResponse(data);
        console.log("Registration successful");
      });
      if (skipped) return;
    } catch (err) {
      // Error is already handled by the service
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid place-content-center py-8 text-gray-900 dark:text-gray-100">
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
        theme="colored"
      />

      <div className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-[20px] py-5 px-6 w-80 shadow dark:shadow-gray-950/40">
        <h1 className="font-bold text-2xl text-gray-900 dark:text-gray-100">Sign Up</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 mb-4">
          Create your account to start shopping with us.
        </p>
        <form onSubmit={onSignup}>
          <div className="mt-5">
            <label htmlFor="name" className="text-gray-900 dark:text-gray-100">Full Name</label>
            <input
              id="name"
              type="text"
              name="Name"
              value={text.Name}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 w-[90%] py-1 px-2 rounded-sm mt-1"
            />
            {formError.Name && (
              <p className="text-red-600 text-sm mt-1">{formError.Name}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="email" className="text-gray-900 dark:text-gray-100">Email</label>
            <input
              id="email"
              type="email"
              name="Email"
              value={text.Email}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 w-[90%] py-1 px-2 rounded-sm mt-1"
            />
            {formError.Email && (
              <p className="text-red-600 text-sm mt-1">{formError.Email}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="password" className="text-gray-900 dark:text-gray-100">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="Password"
                value={text.Password}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 w-[90%] py-1 px-2 rounded-sm mt-1 pr-8"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formError.Password && (
              <p className="text-red-600 text-sm mt-1">{formError.Password}</p>
            )}
          </div>



          {formError.general && (
            <p className="text-red-600 text-sm mt-2">{formError.general}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 text-white py-2 px-4 rounded-md mt-5 hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link to="/SignIn" className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
