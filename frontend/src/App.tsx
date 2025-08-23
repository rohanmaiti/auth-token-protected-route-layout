import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Userlayout } from "./layouts/Userlayout";
import { Doctorlayout } from "./layouts/Doctorlayout";
import { Loginpage } from "./authpages/Loginpage";
import { Signuppage } from "./authpages/Signuppage";
import IsAuthUser from "./protectedRoutes/IsAuthUser";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function App() {
  const { check } = useSelector((store:any) => store.authReducer);
  const dispatch = useDispatch();
  useEffect(()=> {
      dispatch(check());
  },[])
  return (
    <>
      <Routes>
        <Route path="/login" element={<Loginpage />} />
        <Route path="/signup" element={<Signuppage />} />

        <Route element={<IsAuthUser />}>
          <Route path={"/user/dashboard"} element={<Userlayout />}>

          </Route>
        </Route>
        <Route path={"/doctor/dashboard"} element={<Doctorlayout />}>
        
        </Route>
      </Routes>
    </>
  );
}

export default App;
