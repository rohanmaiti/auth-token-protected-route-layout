import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom";

function IsAuthUser() {
  const { authUser } = useSelector((store:any) => store.authReducer);

  if (authUser?.userType === 'user')
  return (
    <Outlet/>
  )
  else {
    <Navigate to='/login' />
  }
}

export default IsAuthUser;