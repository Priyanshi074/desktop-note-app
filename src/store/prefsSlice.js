import { createSlice } from "@reduxjs/toolkit";

const saved = JSON.parse(localStorage.getItem("prefs") || "null");

const slice = createSlice({
  name: "prefs",
  initialState: saved || { theme: "dark", fontSize: 16, lastUser: "" },
  reducers: {
    setTheme(state, { payload }) {
      state.theme = payload;
      localStorage.setItem("prefs", JSON.stringify(state));
    },
    setFontSize(state, { payload }) {
      state.fontSize = payload;
      localStorage.setItem("prefs", JSON.stringify(state));
    },
    setLastUser(state, { payload }) {
      state.lastUser = payload;
      localStorage.setItem("prefs", JSON.stringify(state));
    },
  },
});

export const { setTheme, setFontSize, setLastUser } = slice.actions;
export default slice.reducer;
