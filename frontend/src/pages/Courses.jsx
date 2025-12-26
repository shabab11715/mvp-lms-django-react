import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";
import { Link } from "react-router-dom";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const d = await apiFetch("/courses/");
        setCourses(d);
      } catch (ex) {
        setErr(ex.message);
      }
    })();
  }, []);

  return (
    <div>
      <h2>Courses</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}

      <ul>
        {courses.map((c) => (
          <li key={c.id}>
            <Link to={`/courses/${c.id}`}>{c.title}</Link> (Instructor: {c.instructor_username})
          </li>
        ))}
      </ul>
    </div>
  );
}
