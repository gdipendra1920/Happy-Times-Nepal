import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import loginImage from "../assets/loginimages.png";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../redux/slices/authSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate(); // Fixed typo: was nagivate
  const location = useLocation();

  // Redux state
  const { user } = useSelector((state) => state.auth);

  // Get redirect parameter
  const queryParams = new URLSearchParams(location.search);
  const redirect = queryParams.get("redirect") || "/";
  const isCheckoutRedirect = redirect.includes("checkout");

  // Effect to handle navigation after login
  useEffect(() => {
    if (user) {
      // Direct navigation since mergeCart logic is removed
      navigate(isCheckoutRedirect ? "/checkout" : redirect);
    }
  }, [user, navigate, redirect, isCheckoutRedirect]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Side: Login Form */}
      <div className="w-full md:w-1/2 flex justify-center items-center p-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
        >
          <h2 className="text-xl font-medium text-center mb-6">
            Happy Times Nepal
          </h2>

          <h3 className="text-2xl font-bold text-center mb-2">
            Hey There! 👋 😄
          </h3>

          <p className="text-center text-gray-600 mb-6">
            Enter your email and password to login
          </p>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-black outline-none"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Sign In
          </button>

          <p className="mt-6 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link 
              to={`/register?redirect=${encodeURIComponent(redirect)}`} 
              className="text-blue-500 hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>

      {/* Right Side Image */}
      <div className="hidden md:flex w-1/2 bg-gray-50 justify-center items-center">
        <img
          src={loginImage}
          alt="Login illustration"
          className="max-h-[500px] object-contain"
        />
      </div>
    </div>
  );
};

export default Login;