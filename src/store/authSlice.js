import { createSlice } from "@reduxjs/toolkit";

const saved = JSON.parse(localStorage.getItem("auth") || "null");

const slice = createSlice({
  name: "auth",
  initialState: saved || { user: null, token: null },
  reducers: {
    setAuth(state, { payload }) {
      state.user = payload.user;
      state.token = payload.token;
      localStorage.setItem("auth", JSON.stringify(state));
    },
    clearAuth(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("auth");
    },
  },
});

export const { setAuth, clearAuth } = slice.actions;
export default slice.reducer;
