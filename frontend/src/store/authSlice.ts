import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginRequest } from "../api/client";
import type { LoginPayload, TokenResponse } from "../types";

interface AuthState {
  user: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  status: "idle",
  error: null,
};

export const login = createAsyncThunk<
  { username: string; token: TokenResponse },
  LoginPayload,
  { rejectValue: string }
>("auth/login", async (payload, thunkApi) => {
  try {
    const token = await loginRequest(payload);
    return { username: payload.username, token };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return thunkApi.rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
      if (state.status === "failed") {
        state.status = "idle";
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.username;
        state.accessToken = action.payload.token.access_token;
        state.refreshToken = action.payload.token.refresh_token;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Login failed";
        state.isAuthenticated = false;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
