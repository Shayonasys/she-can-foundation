import { useCallback, useEffect, useState } from "react";
import { api } from "../utils/api";

const statusOptions = ["new", "read", "archived"];

function AdminPanel() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.getSubmissions();
      setSubmissions(res.data);
    } catch (err) {
      setError(err.message || "Failed to load submissions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.updateSubmissionStatus(id, status);
      setSubmissions((prev) =>
        prev.map((s) => (s._id === id ? { ...s, status } : s)),
      );
    } catch (err) {
      alert(err.message || "Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this submission?")) return;
    try {
      await api.deleteSubmission(id);
      setSubmissions((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <main className="admin-main">
      <div className="admin-header">
        <h2 className="admin-title">Admin Panel</h2>
        <p className="admin-subtitle">Manage form submissions</p>
        <button type="button" className="refresh-btn" onClick={loadSubmissions}>
          Refresh
        </button>
      </div>

      {loading && <p className="page-loading">Loading submissions...</p>}
      {error && <p className="alert alert-error">{error}</p>}

      {!loading && !error && submissions.length === 0 && (
        <p className="empty-state">No submissions yet.</p>
      )}

      {!loading && submissions.length > 0 && (
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((item) => (
                <tr key={item._id}>
                  <td data-label="Name">{item.name}</td>
                  <td data-label="Email">{item.email}</td>
                  <td data-label="Message" className="message-cell">
                    {item.message}
                  </td>
                  <td data-label="Status">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item._id, e.target.value)
                      }
                      className="status-select"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td data-label="Date">{formatDate(item.createdAt)}</td>
                  <td data-label="Actions">
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default AdminPanel;
