import { Box, Grid } from "@mui/material";
import { Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, Outlet } from "react-router-dom";
import { logoutUser } from "../store/slices/auth/auth.slice";

export const Doctorlayout = () => {
  const dispatch = useDispatch();

  const handleLogoutClick = () => {
    console.log("logout clicked");
    dispatch(logoutUser());
  };

  return (
    <>
      <Grid className="border-2 border-green-500 h-screen flex">
        <Box className="flex flex-col items-center justify-between border-amber-600 border-1">
          <div className="flex flex-col justify-evenly">
            <Link className="hover:bg-violet-600" to="/doctor/home">
              {" "}
              Home{" "}
            </Link>
            <Link className="hover:bg-violet-600" to="/doctor/about">
              {" "}
              About{" "}
            </Link>
            <Link className="hover:bg-violet-600" to="/doctor/contact">
              {" "}
              Contact us{" "}
            </Link>
            <Link className="hover:bg-violet-600" to="/doctor/services">
              {" "}
              Services{" "}
            </Link>
          </div>
          <div>
            <button
              className="bg-amber-300 px-1 py-0.5 text-black rounded-md cursor-pointer"
              onClick={handleLogoutClick}
            >
              logout
            </button>
          </div>
        </Box>
        <Grid className="border-1 border-red-500 w-full">
          <Grid>
            <Box className="w-full">
              {" "}
              <h1 className="text-2xl">Doctor</h1>{" "}
            </Box>
          </Grid>
          <Grid className="text-center">
            <Outlet />
          </Grid>
        </Grid>
      </Grid>
      
    </>
  );
};
