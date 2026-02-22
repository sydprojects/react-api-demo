import React, { useEffect, useMemo, useState } from "react";
import type { Task, TaskStatus } from "./types";
import { createTask, fetchTasks, updateTaskStatus } from "./api";

const statusLabel: Record<TaskStatus, string> = {
  open: "Open",
  in_progress: "In progress",
  done: "Done",
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c = { open: 0, in_progress: 0, done: 0 };
    for (const t of tasks) c[t.status]++;
    return c;
  }, [tasks]);

  async function load() {
    setError(null);
    setLoading(true);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (e: any) {
      setError(e?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function onCreate() {
    const trimmed = title.trim();
    if (trimmed.length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const created = await createTask(trimmed);
      setTasks((prev) => [created, ...prev]);
      setTitle("");
    } catch (e: any) {
      setError(e?.message || "Failed to create task.");
    } finally {
      setSaving(false);
    }
  }

  async function onChangeStatus(id: number, status: TaskStatus) {
    setError(null);
    // optimistic update
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    try {
      await updateTaskStatus(id, status);
    } catch (e: any) {
      setError(e?.message || "Failed to update task.");
      // revert by reloading (simple and safe)
      void load();
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div>
            <h1>React + API Demo</h1>
            <small>
              Open: {counts.open} • In progress: {counts.in_progress} • Done: {counts.done}
            </small>
          </div>
          <small>Local dev: React (Vite) + Node API</small>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="row">
          <input
            type="text"
            value={title}
            placeholder="Add a task (min 3 chars)…"
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void onCreate();
            }}
            disabled={saving}
          />
          <button onClick={() => void onCreate()} disabled={saving}>
            {saving ? "Adding…" : "Add"}
          </button>
          <button onClick={() => void load()} disabled={loading || saving}>
            Refresh
          </button>
        </div>

        {loading ? (
          <small>Loading…</small>
        ) : (
          <div className="list">
            {tasks.map((t) => (
              <div className="item" key={t.id}>
                <div>
                  <p className="itemTitle">{t.title}</p>
                  <div className="meta">Created: {new Date(t.createdAt).toLocaleString()}</div>
                </div>
                <div>
                  <select
                    value={t.status}
                    onChange={(e) => void onChangeStatus(t.id, e.target.value as TaskStatus)}
                  >
                    {Object.keys(statusLabel).map((s) => (
                      <option key={s} value={s}>
                        {statusLabel[s as TaskStatus]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
            {tasks.length === 0 && <small>No tasks yet.</small>}
          </div>
        )}
      </div>
    </div>
  );
}
