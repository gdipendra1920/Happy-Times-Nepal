import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import registerImage from "../assets/Registerimage.png";
import { registerUser } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";

/**
 * Register Component
 * ------------------
 * Includes confirm password & password strength indicator
 */
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

  /* ---------------- Password Strength Logic ---------------- */
  const getPasswordStrength = () => {
    if (password.length === 0) return "";

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 1) return "Weak";
    if (strength === 2 || strength === 3) return "Medium";
    return "Strong";
  };

  const strength = getPasswordStrength();

  const strengthColor = {
    Weak: "bg-red-500",
    Medium: "bg-yellow-500",
    Strong: "bg-green-500",
  }[strength];

  /* ---------------- Submit ---------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
   

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    dispatch(registerUser({ name, email, password }));
    console.log({ name, email, password, confirmPassword });
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Side */}
      <div className="w-full md:w-1/2 flex justify-center items-center p-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
        >
          <h2 className="text-xl font-medium text-center mb-6">
            Happy Times Nepal
          </h2>

          <h3 className="text-2xl font-bold text-center mb-2">
            Create Account 🚀
          </h3>

          <p className="text-center text-gray-600 mb-6">
            Sign up to get started
          </p>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-2">
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* Password Strength Indicator */}
          {strength && (
            <div className="mb-4">
              <div className="h-2 w-full bg-gray-200 rounded">
                <div
                  className={`h-2 rounded ${strengthColor}`}
                  style={{
                    width:
                      strength === "Weak"
                        ? "33%"
                        : strength === "Medium"
                        ? "66%"
                        : "100%",
                  }}
                />
              </div>
              <p className="text-sm mt-1">
                Strength:{" "}
                <span className="font-semibold">{strength}</span>
              </p>
            </div>
          )}

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full p-2 border rounded ${
                confirmPassword &&
                password !== confirmPassword &&
                "border-red-500"
              }`}
              required
            />
            {confirmPassword && password !== confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                Passwords do not match
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Sign Up
          </button>

          <p className="mt-6 text-center text-sm">
            Already have an account?{" "}
            <Link to={`/login?redirect=${encodeURIComponent(redirect)}`} className="text-blue-500 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>

      {/* Right Side Image */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-8">
        <img
          src={registerImage}
          alt="Register illustration"
          className="max-h-[500px] object-contain"
        />
      </div>
    </div>
  );
};

export default Register;
