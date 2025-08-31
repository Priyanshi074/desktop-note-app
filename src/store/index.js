import { configureStore } from "@reduxjs/toolkit";
import auth from "./authSlice.js";
import prefs from "./prefsSlice.js";

const store = configureStore({
  reducer: { auth, prefs },
});

export default store;
