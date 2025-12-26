import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";
import { useParams } from "react-router-dom";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  async function enroll() {
    setErr("");
    setMsg("");
    try {
      await apiFetch("/enrollments/", {
        method: "POST",
        body: JSON.stringify({ course: Number(id) }),
      });
      setMsg("Enrolled successfully.");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const d = await apiFetch(`/courses/${id}/`);
        setCourse(d);
      } catch (ex) {
        setErr(ex.message);
      }
    })();
  }, [id]);

  return (
    <div>
      <h2>Course Details</h2>
      {err ? <p style={{ color: "red" }}>{err}</p> : null}
      {msg ? <p style={{ color: "green" }}>{msg}</p> : null}
      {!course ? <p>Loading...</p> : (
        <div>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>Instructor: {course.instructor_username}</p>
          <button onClick={enroll}>Enroll</button>
        </div>
      )}
    </div>
  );
}
