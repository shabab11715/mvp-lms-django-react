import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

export default function Profile({ onSaved }) {
  const [me, setMe] = useState(null);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const d = await apiFetch("/auth/me/");
        setMe(d);
        setEmail(d.email || "");
      } catch (ex) {
        setErr(ex.message);
      }
    })();
  }, []);

  async function save() {
    setErr("");
    setMsg("");
    try {
      const d = await apiFetch("/auth/profile/", {
        method: "PUT",
        body: JSON.stringify({ email }),
      });
      setMe(d);
      setMsg("Saved.");
      await onSaved();
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div>
      <h2>Profile</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}
      {msg ? <p style={{ color: "green" }}>{msg}</p> : null}

      {!me ? <p>Loading...</p> : (
        <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
          <div>Username: {me.username}</div>
          <div>Role: {me.role}</div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <button onClick={save}>Update</button>
        </div>
      )}
    </div>
  );
}
