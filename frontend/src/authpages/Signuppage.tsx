import React from "react";
import { useAuth } from "./useAuth";
import { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";

export const Signuppage = () => {
  const { emailRef, passwordRef, userTypeRef, handleSingupClick, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-violet-900 to-amber-900">
        <h2 className="text-2xl text-amber-400 animate-pulse">Signing up...</h2>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-violet-900 to-amber-900 animate-gradient-x">
        <div className="bg-gray-800/90 rounded-xl shadow-2xl p-8 w-full max-w-md flex flex-col items-center animate-fade-in">
          <h1 className="text-3xl font-bold mb-6 text-amber-400 animate-bounce">Signup</h1>
          <input
            type="email"
            placeholder="Enter your email"
            ref={emailRef}
            className="w-full px-4 py-2 mb-4 border border-violet-700 rounded-lg bg-gray-900 text-amber-100 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300"
          />
          <input
            type="password"
            placeholder="Enter your password"
            ref={passwordRef}
            className="w-full px-4 py-2 mb-4 border border-violet-700 rounded-lg bg-gray-900 text-amber-100 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300"
          />
          <select
            name="userType"
            id="userType"
            ref={userTypeRef}
            defaultValue=""
            className="w-full px-4 py-2 mb-6 border border-violet-700 rounded-lg bg-gray-900 text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300"
          >
            <option value="" disabled className="text-gray-400 bg-gray-900">
              Choose user type
            </option>
            <option value="user" className="bg-gray-900 text-amber-100">User</option>
            <option value="doctor" className="bg-gray-900 text-amber-100">Doctor</option>
          </select>
          <button
            onClick={handleSingupClick}
            className="w-full py-2 bg-amber-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-amber-500 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Sign up
          </button>
          <div className="mt-6 text-amber-100">
            Already have an account?{" "}
            <Link to="/login" className="text-amber-400 underline hover:text-amber-300 transition-all duration-200">
              Login
            </Link>
          </div>
        </div>
      </div>
      {/* Tailwind custom animation keyframes */}
      <style>
        {`
          .animate-gradient-x {
            animation: gradient-x 6s ease infinite alternate;
            background-size: 200% 200%;
          }
          @keyframes gradient-x {
            0% { background-position: 0% 50%; }
            100% { background-position: 100% 50%; }
          }
          .animate-fade-in {
            animation: fade-in 1s ease;
          }
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px);}
            to { opacity: 1; transform: translateY(0);}
          }
        `}
      </style>
      </>
      );
    };