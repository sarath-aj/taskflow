import { useState, useEffect } from "react";

// In K8s, the API is accessed via Ingress at /api
// So we don't hardcode a hostname — relative path works for both local dev and K8s
const API = "/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error("Failed to fetch");
      setTasks(await res.json());
      setError(null);
    } catch (e) {
      setError("Cannot reach API. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async () => {
    if (!input.trim()) return;
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: input }),
    });
    setInput("");
    fetchTasks();
  };

  const toggleTask = async (id) => {
    await fetch(`${API}/${id}`, { method: "PATCH" });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  return (
    <div style={{ maxWidth: 600, margin: "60px auto", fontFamily: "sans-serif", padding: "0 1rem" }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>TaskFlow ✅</h1>
      <p style={{ color: "#888", marginBottom: 24 }}>Running on Kubernetes</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: "10px 14px", fontSize: 15, borderRadius: 8, border: "1px solid #ddd" }}
        />
        <button
          onClick={addTask}
          style={{ padding: "10px 20px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 15 }}
        >
          Add
        </button>
      </div>

      {loading && <p style={{ color: "#888" }}>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {tasks.map((task) => (
        <div key={task._id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #f0f0f0" }}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task._id)}
            style={{ width: 18, height: 18, cursor: "pointer" }}
          />
          <span style={{ flex: 1, fontSize: 15, textDecoration: task.completed ? "line-through" : "none", color: task.completed ? "#aaa" : "#111" }}>
            {task.title}
          </span>
          <button
            onClick={() => deleteTask(task._id)}
            style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: 18 }}
          >
            ✕
          </button>
        </div>
      ))}

      {!loading && tasks.length === 0 && !error && (
        <p style={{ color: "#aaa", textAlign: "center", marginTop: 40 }}>No tasks yet. Add one above!</p>
      )}
    </div>
  );
}
