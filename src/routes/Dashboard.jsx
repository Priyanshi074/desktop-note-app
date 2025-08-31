import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { api, socket } from "../api/client.js";
import NoteItem from "../components/NoteItem.jsx";

export default function Dashboard() {
  const token = useSelector((s) => s.auth.token);
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loadingRef = useRef(false);

  // connect socket
  useEffect(() => {
    if (!token) return;
    socket.auth = { token };
    socket.connect();
    socket.on("note_added", (note) => setNotes((prev) => [note, ...prev]));
    return () => socket.disconnect();
  }, [token]);

  const fetchPage = async () => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;
    try {
      const { data } = await api.get(`/notes?page=${page}&limit=20`);
      setNotes((prev) => [...prev, ...data.items]);
      setHasMore(data.items.length === 20);
      setPage((p) => p + 1);
      // naive offline cache:
      localStorage.setItem(
        "notes_cache",
        JSON.stringify({ items: [...notes, ...data.items] })
      );
    } catch {
      // offline-first: show cached
      const cached = JSON.parse(
        localStorage.getItem("notes_cache") || '{"items":[]}'
      );
      if (cached.items?.length) setNotes(cached.items);
      setHasMore(false);
    } finally {
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    fetchPage();
    // eslint-disable-next-line
  }, []);

  const addNote = async () => {
    if (!input.trim()) return;
    try {
      const { data } = await api.post("/notes", { content: input });
      setNotes((prev) => [data, ...prev]);
      setInput("");
    } catch (e) {
      alert("Failed to add note (offline?) — saved locally.");
      const local = {
        id: `local_${Date.now()}`,
        content: input,
        createdAt: new Date().toISOString(),
        localOnly: true,
      };
      setNotes((prev) => [local, ...prev]);
      setInput("");
      // you might store unsynced notes in IndexedDB; simplified here
    }
  };

  // infinite scroll
  useEffect(() => {
    const onScroll = () => {
      const bottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;
      if (bottom) fetchPage();
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [page, hasMore]);

  return (
    <div className="container">
      <div className="card">
        <div className="row">
          <input
            className="input"
            placeholder="Write a note…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="button" onClick={addNote}>
            Add
          </button>
        </div>
      </div>
      <div className="space" />
      {notes.map((n) => (
        <NoteItem key={n.id || n._id} note={n} />
      ))}
      {!hasMore && (
        <div style={{ textAlign: "center", opacity: 0.6, padding: 20 }}>
          No more notes
        </div>
      )}
    </div>
  );
}
