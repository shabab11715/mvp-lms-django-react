import React, { useState } from "react";
import { login } from "../auth";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      await login(username, password);
      await onLogin();
      nav("/dashboard");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div>
      <h2>Login</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 320 }}>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <p>
        <Link to="/register">Register</Link> | <Link to="/forgot">Forgot password</Link>
      </p>
    </div>
  );
}
