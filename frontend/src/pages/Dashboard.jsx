import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const d = await apiFetch("/dashboard/summary/");
        setData(d);
      } catch (ex) {
        setErr(ex.message);
      }
    })();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}
      {!data ? <p>Loading...</p> : <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}
