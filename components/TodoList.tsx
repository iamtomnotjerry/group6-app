"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

export type TodoDTO = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

function formatTime(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function TodoList({ initialTodos }: { initialTodos: TodoDTO[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [pending, setPending] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const remaining = useMemo(() => initialTodos.filter((t) => !t.completed).length, [initialTodos]);

  async function onAdd(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!title.trim()) return;

    setPending(true);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? res.statusText);
      }
      setTitle("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setPending(false);
    }
  }

  async function toggleCompleted(id: number, completed: boolean) {
    setError(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? res.statusText);
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setBusyId(null);
    }
  }

  async function removeTodo(id: number) {
    setError(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? res.statusText);
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="card card-elevated" aria-label="Todo list">
      <form onSubmit={onAdd} className="todo-form">
        <label className="sr-only" htmlFor="task-input">
          New task
        </label>
        <div className="form-row">
          <input
            id="task-input"
            name="title"
            type="text"
            autoComplete="off"
            placeholder="What needs doing?"
            maxLength={500}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={pending}
            aria-label="New task title"
          />
          <button type="submit" className="btn-primary" disabled={pending || !title.trim()}>
            {pending ? "Adding…" : "Add task"}
          </button>
        </div>
        {error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : null}
      </form>

      <div className="list-header">
        <h2 className="list-title">Your tasks</h2>
        {initialTodos.length > 0 ? (
          <span className="list-badge">
            {remaining} left
          </span>
        ) : null}
      </div>

      {initialTodos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
              <path d="M16 24l6 6 12-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" />
            </svg>
          </div>
          <p className="empty-title">All clear</p>
          <p className="empty">Add your first task above — it saves to MySQL via the API.</p>
        </div>
      ) : (
        <ul className="todo-list">
          {initialTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "todo-row done" : "todo-row"}>
              <label className="todo-label">
                <input
                  type="checkbox"
                  className="todo-check"
                  checked={todo.completed}
                  disabled={busyId === todo.id}
                  onChange={() => void toggleCompleted(todo.id, todo.completed)}
                  aria-label={todo.completed ? `Mark incomplete: ${todo.title}` : `Mark done: ${todo.title}`}
                />
                <span className="todo-title">{todo.title}</span>
              </label>
              <div className="todo-meta">
                <time dateTime={todo.createdAt}>{formatTime(todo.createdAt)}</time>
                <button
                  type="button"
                  className="btn-delete"
                  disabled={busyId === todo.id}
                  onClick={() => void removeTodo(todo.id)}
                  aria-label={`Delete: ${todo.title}`}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
