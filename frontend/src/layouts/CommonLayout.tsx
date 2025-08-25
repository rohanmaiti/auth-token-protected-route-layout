import { Grid } from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";

export const CommonLayout = () => {
  const { authUser } = useSelector((state: any) => state?.authReducer);

  if (!authUser) {
    return (
      <Grid>
        <h1>Common Layout</h1> 
        <Link to={"/login"}>Login</Link> <br />
        <Link to={"/signup"}>Signup</Link>
      </Grid>
    );
  }
else {
    return <Navigate to={`/${authUser?.userType}`} />;
}
};
