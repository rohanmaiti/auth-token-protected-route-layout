import { useAuth } from "./useAuth";
import { Toaster } from "react-hot-toast";
export const Loginpage = () => {
  const { emailRef, passwordRef, userTypeRef, handleLoginClick } = useAuth();

  return (
    <>
      <div>
        <h1>Login</h1>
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

        <button onClick={handleLoginClick}>login</button>
      </div>

      <Toaster/>
    </>
  );
};
