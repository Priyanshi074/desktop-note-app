import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFontSize, setTheme } from "../store/prefsSlice.js";

export default function Settings() {
  const dispatch = useDispatch();
  const { theme, fontSize } = useSelector((s) => s.prefs);

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 540, margin: "20px auto" }}>
        <h2>Settings</h2>
        <div className="space" />
        <label>Theme</label>
        <select
          className="select"
          value={theme}
          onChange={(e) => dispatch(setTheme(e.target.value))}
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
        <div className="space" />
        <label>Font size ({fontSize}px)</label>
        <input
          className="input"
          type="range"
          min="12"
          max="22"
          value={fontSize}
          onChange={(e) => dispatch(setFontSize(Number(e.target.value)))}
        />
      </div>
    </div>
  );
}
