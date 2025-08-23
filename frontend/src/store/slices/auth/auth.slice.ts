import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../lib/axios";
import toast from "react-hot-toast";
import { createElement } from "react";

export const loginUser = createAsyncThunk("/auth/login", async (data:any, {rejectWithValue}) => {
  try {
    const res = await axiosInstance.post("/auth/v1/login", data, { withCredentials: true });
    return res.data;
  } catch (error) {
    return rejectWithValue(error?.response?.data);
  }
});

export const signupUser = createAsyncThunk("/auth/signup", async (data:any,  { rejectWithValue }) => {
  try {
    const res = await axiosInstance.post("/auth/v1/signup", data, { withCredentials: true });
    return res.data;
  } catch (error) {
    return rejectWithValue(error?.response?.data);
  }
});

export const logoutUser = createAsyncThunk("/auth/logout", async (_,  {rejectWithValue} ) => {
  try {
    const res = await axiosInstance.post("/auth/v1/logout", _, { withCredentials: true });
    return res.data;
  } catch (error) {
    return rejectWithValue(error?.response?.data);
  }
});

export const check = createAsyncThunk('/auth/check', async (data:any, {rejectWithValue}) => {
  try {
      const res = await axiosInstance.get('/auth/v1/check', { withCredentials: true });
      return res.data;
  } catch (error) {
    return rejectWithValue(error?.response?.data);
  }
})

interface AuthState {
  authUser: any;
  loading: boolean;
  authError: any;
}

const authSlice = createSlice<any>({
  name: "auth-slice",
  initialState: {
    authUser: null,
    loading: false,
    authError: null,
  },
  reducers: {
    logout: (state: AuthState) => {
      state.authUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
    .addCase(loginUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.authUser = action.payload;
      toast.success('Login successfull');
    })
    .addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.authError = action.payload;
      toast.error(action?.payload?.message);
    })
    .addCase(logoutUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(logoutUser.fulfilled, (state, action) => {
      state.loading = false;
      state.authUser = null;
      toast.success(action.payload.message);
    })
    .addCase(logoutUser.rejected, (state, action) => {
      state.loading = false;
      state.authError = action.payload;
    })
    .addCase(signupUser.pending, (state) => {
        state.loading = true;
    })
    .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authUser = action.payload;
        console.log('authUser', state.authUser);
        toast.success('Singup successfull');
    })
    .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.authError = action.payload;
        toast.error(action?.payload?.message);
    })
    .addCase(check.fulfilled, (state, action) => {
        state.authUser = action.payload;
    })
    
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
