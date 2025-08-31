import React from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./routes/Login.jsx";
import Dashboard from "./routes/Dashboard.jsx";
import Settings from "./routes/Settings.jsx";
import TopBar from "./components/TopBar.jsx";
import { useSelector } from "react-redux";

export default function App() {
  const token = useSelector((s) => s.auth.token);
  const isAuthed = !!token;

  return (
    <>
      <TopBar />
      <Routes>
        <Route
          path="/"
          element={isAuthed ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route
          path="/dashboard"
          element={isAuthed ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/settings"
          element={isAuthed ? <Settings /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
