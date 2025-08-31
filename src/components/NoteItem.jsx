import React from "react";

export default function NoteItem({ note }) {
  return (
    <div className="card" style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>
        {new Date(note.createdAt).toLocaleString()}
      </div>
      <div style={{ whiteSpace: "pre-wrap", marginTop: 6 }}>{note.content}</div>
    </div>
  );
}
