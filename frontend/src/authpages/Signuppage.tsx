import React from "react";
import { useAuth } from "./useAuth";
import { Toaster } from "react-hot-toast";

export const Signuppage = () => {
  const { emailRef, passwordRef, userTypeRef, handleSingupClick, loading } =
    useAuth();

  if (loading) {
    return <h2> Signing up... </h2>;
  }

  return (
    <>
      <div>
        <h1>Signup</h1>
        <input type="email" placeholder="Enter your email" ref={emailRef} />
        <input
          type="password"
          placeholder="Enter your password"
          ref={passwordRef}
        />

        <select name="userType" id="userType" ref={userTypeRef} defaultValue="">
          <option value="" disabled>
            Choose user type
          </option>
          <option value="user">User</option>
          <option value="doctor">Doctor</option>
        </select>

        <button onClick={handleSingupClick}>sign in</button>
      </div>
      
    </>
  );
};
