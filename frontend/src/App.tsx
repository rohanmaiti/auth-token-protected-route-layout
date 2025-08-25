import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { Userlayout } from "./layouts/Userlayout";
import { Doctorlayout } from "./layouts/Doctorlayout";
import { Loginpage } from "./authpages/Loginpage";
import { Signuppage } from "./authpages/Signuppage";
import { IsAuthUser, IsDoctorAuth } from "./protectedRoutes/IsAuthUser";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { check } from "./store/slices/auth/auth.slice";
import { Toaster } from "react-hot-toast";
import { CommonLayout } from "./layouts/CommonLayout";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(check());
  }, []);
  return (
    <div className="w-screen">
      <Routes>
        <Route path="/" element={<CommonLayout/>} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/signup" element={<Signuppage />} />

        <Route element={<IsAuthUser />}>
          <Route path={"/user/"} element={<Userlayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<h1>Home</h1>} />
            <Route path="about" element={<h1>About</h1>} />
            <Route path="contact" element={<h1>Contact</h1>} />
            <Route path="services" element={<h1>Services</h1>} />
          </Route>
        </Route>

        <Route element={<IsDoctorAuth />}>
          <Route path={"/doctor/"} element={<Doctorlayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<h1>Doctor Home</h1>} />
            <Route path="about" element={<h1>Doc About</h1>} />
            <Route path="contact" element={<h1>Doc Contact</h1>} />
            <Route path="services" element={<h1>Doc Services</h1>} />
          </Route>
        </Route>

        <Route path="*" element={<h1>404 not found</h1>}  />
      </Routes>

      

    <Toaster/>
    </div>
  );
}

export default App;
