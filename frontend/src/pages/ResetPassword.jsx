import React, { useState } from "react";
import { apiFetch } from "../api";
import { Link, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      await apiFetch("/auth/password/reset/", {
        method: "POST",
        body: JSON.stringify({ token, new_password: newPassword }),
      });
      nav("/login");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div>
      <h2>Reset Password</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <input placeholder="Token" value={token} onChange={(e) => setToken(e.target.value)} />
        <input placeholder="New password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <button type="submit">Reset</button>
      </form>
      <p><Link to="/login">Back to login</Link></p>
    </div>
  );
}
