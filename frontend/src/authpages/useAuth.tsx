import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/slices/auth/auth.slice";
import { logoutUser } from "../store/slices/auth/auth.slice";
import { signupUser } from "../store/slices/auth/auth.slice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const useAuth = () => {
  const dispatch = useDispatch(); 
  const { authUser, loading } = useSelector((store:any)=> store.authReducer)
  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const userTypeRef = useRef<HTMLSelectElement | null>(null);
  const navigate = useNavigate();

  useEffect(()=> {
    if (authUser) {
      if (authUser.userType === 'user') {
        navigate('/user');
      }
      else {
        navigate('/doctor');
      }
    }
  }, [authUser])

  const handleLoginClick = () => {
    const email = emailRef?.current?.value;
    const password = passwordRef?.current?.value;
    const userType = userTypeRef?.current?.value;

    if (!email || !password || !userType) {
      return toast("‼️ All fields are mandatory");
    }
    // call api and send the data to BE to validate
    const payload = {
      email,
      password,
      userType,
    };
    try {
      dispatch(loginUser(payload));
    } catch (error) {
        console.log(error?.message);
    }
  };

  const handleSingupClick = () => {
    const email = emailRef?.current?.value;
    const password = passwordRef?.current?.value;
    const userType = userTypeRef?.current?.value;

    if (!email || !password || !userType) {
      return toast("‼️ All fields are mandatory");
    }
    const payload = {
      email,
      password,
      userType,
    };
    dispatch(signupUser(payload));    
  };
  return {
    emailRef,
    passwordRef,
    userTypeRef,
    handleLoginClick,
    handleSingupClick,
    loading
  };
};
