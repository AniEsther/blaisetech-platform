// pages/TechnicianDashboard.jsx
// A technician sees jobs assigned to them,
// updates status as they work, and submits a report when finished.

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function TechnicianDashboard() {
  const [tasks, setTasks] = useState([]);
  const [reportDrafts, setReportDrafts] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  function loadTasks() {
    api
      .get("/tasks/my")
      .then((res) => {
        setTasks(res.data);
      })
      .catch((err) => {
        setMessage(
          err.response?.data?.message || "Could not load assigned tasks."
        );
      });
  }

  async function setStatus(id, status) {
    setMessage("");

    try {
      await api.patch(`/tasks/${id}`, { status });
      loadTasks();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Could not update task status."
      );
    }
  }

  async function submitReport(id) {
    setMessage("");

    const report = reportDrafts[id];

    if (!report) {
      setMessage("Please write a short report before submitting.");
      return;
    }

    try {
      await api.patch(`/tasks/${id}`, {
        report,
        status: "completed",
      });

      setMessage(
        "Report submitted and task marked as completed."
      );

      setReportDrafts((prev) => ({
        ...prev,
        [id]: "",
      }));

      loadTasks();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Could not submit report."
      );
    }
  }

  return (
    <div className="section">
      <h1>My Assigned Tasks</h1>

      <p style={{ color: "var(--grey)" }}>
        Jobs assigned to you by the admin. Update the status as you work,
        and submit a short report once the job is done.
      </p>

      <div className="card-grid">
        {tasks.map((task) => (
          <div key={task.id} className="card">
            <h3>{task.title}</h3>

            {task.Booking && (
              <p>
                <strong>Related booking:</strong> #{task.Booking.id} —{" "}
                {task.Booking.Service?.name}
              </p>
            )}

            {task.instructions && (
              <p>{task.instructions}</p>
            )}

            {task.dueDate && (
              <p>
                <strong>Due:</strong> {task.dueDate}
              </p>
            )}

            <p>
              <span className={`badge ${task.status}`}>
                {task.status}
              </span>
            </p>

            <label
              style={{
                fontWeight: 600,
                fontSize: "0.9rem",
                display: "block",
                marginTop: 10,
              }}
            >
              Update Status
            </label>

            <select
              value={task.status}
              onChange={(e) =>
                setStatus(task.id, e.target.value)
              }
            >
              <option value="assigned">
                Assigned
              </option>

              <option value="in_progress">
                In Progress
              </option>

              <option value="completed">
                Completed
              </option>
            </select>

            {task.status !== "completed" ? (
              <>
                <label
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    display: "block",
                    marginTop: 14,
                  }}
                >
                  Submit Report
                </label>

                <textarea
                  placeholder="Describe what was done, parts used, and the outcome..."
                  value={reportDrafts[task.id] || ""}
                  onChange={(e) =>
                    setReportDrafts({
                      ...reportDrafts,
                      [task.id]: e.target.value,
                    })
                  }
                  style={{
                    width: "100%",
                    padding: 10,
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    minHeight: 80,
                    marginTop: 6,
                  }}
                />

                <button
                  className="btn-primary"
                  style={{ marginTop: 10 }}
                  onClick={() => submitReport(task.id)}
                >
                  Submit Report &amp; Complete
                </button>
              </>
            ) : (
              <div style={{ marginTop: 14 }}>
                <strong>Submitted Report:</strong>

                <p>
                  {task.report || "No report was submitted."}
                </p>
              </div>
            )}
          </div>
        ))}

        {tasks.length === 0 && (
          <p>No tasks assigned to you yet.</p>
        )}
      </div>

      {message && (
        <p className="notice">{message}</p>
      )}
    </div>
  );
}