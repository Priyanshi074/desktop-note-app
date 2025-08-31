import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "../store/authSlice.js";

export default function TopBar() {
  const loc = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((s) => s.auth.token);

  const resize = (mode) => {
    window.electronAPI?.resizeWindow(mode); // compact | expand
  };

  const logout = () => {
    dispatch(clearAuth());
    navigate("/");
  };

  return (
    <div className="topbar">
      <div className="row">
        <strong>NotesDesk</strong>
        <span className="badge">{loc.pathname}</span>
      </div>
      <div className="row">
        <button className="button" onClick={() => resize("compact")}>
          Compact
        </button>
        <button className="button" onClick={() => resize("expand")}>
          Expand
        </button>
        <Link to="/dashboard" className="button">
          Dashboard
        </Link>
        <Link to="/settings" className="button">
          Settings
        </Link>
        {token && (
          <button className="button" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
