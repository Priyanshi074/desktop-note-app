import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setAuth } from "../store/authSlice.js";
import { setLastUser } from "../store/prefsSlice.js";
import { api } from "../api/client.js";

export default function Login() {
  const [mode, setMode] = useState("login"); // 'login' | 'signup'
  const [username, setUsername] = useState(
    localStorage.prefs ? JSON.parse(localStorage.prefs).lastUser || "" : ""
  );
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const dispatch = useDispatch();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      // Hit your backend
      const url = mode === "login" ? "/auth/login" : "/auth/signup";
      const { data } = await api.post(url, { username, password });
      dispatch(setAuth({ user: data.user, token: data.token }));
      dispatch(setLastUser(username));
    } catch (e) {
      setErr(e?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 420, margin: "50px auto" }}>
        <h2>{mode === "login" ? "Login" : "Create account"}</h2>
        <div className="space" />
        <form onSubmit={submit}>
          <input
            className="input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <div className="space" />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="space" />
          <button className="button" disabled={loading}>
            {loading ? "Please wait…" : mode === "login" ? "Login" : "Sign up"}
          </button>
        </form>
        {err && (
          <>
            <div className="space" />
            <div style={{ color: "#ff7b7b" }}>{err}</div>
          </>
        )}
        <div className="space" />
        <button
          className="button"
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          {mode === "login" ? "Create a new account" : "Have an account? Login"}
        </button>
      </div>
    </div>
  );
}
