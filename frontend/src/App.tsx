import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Userlayout } from "./layouts/Userlayout";
import { Doctorlayout } from "./layouts/Doctorlayout";
import { Loginpage } from "./authpages/Loginpage";
import { Signuppage } from "./authpages/Signuppage";
import IsAuthUser from "./protectedRoutes/IsAuthUser";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { check } from "./store/slices/auth/auth.slice";

function App() {  
  const dispatch = useDispatch();
  useEffect(()=> {
      dispatch(check());
  },[])
  return (
    <div className="w-screen p-4" >
      <Routes>
        <Route path="/login" element={<Loginpage />} />
        <Route path="/signup" element={<Signuppage />} />

        <Route element={<IsAuthUser />}>
          <Route path={"/user/"} element={<Userlayout />}>
              <Route path="home" element={<h1>Home</h1>} />
              <Route path="about" element={<h1>About</h1>} />
              <Route path="contact" element={<h1>Contact</h1>} />
              <Route path="services" element={<h1>Services</h1>} />
          </Route>
        </Route>
        <Route path={"/doctor/dashboard"} element={<Doctorlayout />}>
        
        </Route>
      </Routes>
    </div>
  );
}

export default App;
