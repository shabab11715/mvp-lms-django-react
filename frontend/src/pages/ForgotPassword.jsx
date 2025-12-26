import React, { useState } from "react";
import { apiFetch } from "../api";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setToken("");
    try {
      const data = await apiFetch("/auth/password/forgot/", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setToken(data.token || "");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div>
      <h2>Forgot Password</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <input placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">Generate reset token</button>
      </form>

      {token ? (
        <div style={{ marginTop: 12 }}>
          <p>Reset token (MVP):</p>
          <code>{token}</code>
          <p><Link to="/reset">Go to reset page</Link></p>
        </div>
      ) : null}

      <p><Link to="/login">Back to login</Link></p>
    </div>
  );
}
