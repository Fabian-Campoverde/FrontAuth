import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface IUser {
    name: string,
    email: string,
    id: number,

}

interface AuthState {
    token: string | null,
    user: IUser | null,
    isAuthenticated: boolean,
    isLoading: boolean,
}
const initialState : AuthState = {
    token: null,
    user: null,
    isAuthenticated: false,
    isLoading: false,
}

const BASE_URL = 'http://127.0.0.1:8000/api';

// LOGIN
export const loginUserThunk = createAsyncThunk(
  'auth/login',
  async (user: any, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${BASE_URL}/auth/login`, user);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

// REGISTER
export const registerUserThunk = createAsyncThunk(
  'auth/register',
  async (user: any, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${BASE_URL}/auth/register`, user);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder : any) => {
        builder.
            addCase(loginUserThunk.pending, (state: AuthState) => {
                state.isLoading = true;
            })
            .addCase(loginUserThunk.fulfilled, (state: AuthState, action: any) => {
                state.isLoading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isAuthenticated = true;
            })
            .addCase(loginUserThunk.rejected, (state: AuthState, ) => {
                state.isLoading = false;
                state.token = null;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(registerUserThunk.pending, (state: AuthState) => {
                state.isLoading = true;
            })
            .addCase(registerUserThunk.fulfilled, (state: AuthState, action: any) => {
                state.isLoading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isAuthenticated = true;
            })
            .addCase(registerUserThunk.rejected, (state: AuthState, ) => {
                state.isLoading = false;
                state.token = null;
                state.user = null;
                state.isAuthenticated = false;
            });

    },

});

export default authSlice.reducer;