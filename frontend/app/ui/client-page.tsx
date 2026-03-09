"use client";

import { useEffect, useState } from "react";
import { Todo } from "@/types/todo";
import { getTodos } from "@/lib/api";

export default function ClientPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  // get todo
  useEffect(() => {
    async function loadTodos() {
      const data = await getTodos();
      setTodos(data);
    }
    loadTodos();
  }, []);

  // create todo
  async function handleCreate() {
    if (!title.trim()) return;

    const res = await fetch("http://127.0.0.1:8000/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });
    const newTodo = await res.json();
    setTodos((prev) => [...prev, newTodo]);
    setTitle("");
  }

  // delete todo
  async function handleDelete(id: number) {
    await fetch(`http://127.0.0.1:8000/api/todos/${id}`, {
      method: "DELETE",
    });
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // edit todo
  function startEdit(todo: Todo) {
    setEditingId(todo.id);
    setEditingText(todo.title);
  }
  async function handleUpdate(id: number) {
    const res = await fetch(`http://127.0.0.1:8000/api/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: editingText }),
    });

    const updated = await res.json();

    setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));

    setEditingId(null);
    setEditingText("");
  }

  return (
    <main className="min-h-screen flex justify-center items-center px-4">
      <div className="w-full max-w-xl bg-neutral-900 p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">TaskStack</h1>
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter a task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 rounded-md bg-neutral-800 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          />
          <button
            onClick={handleCreate}
            className="px-6 py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Add
          </button>
        </div>

        <div className="bg-neutral-800 rounded-md p-4 h-72 overflow-y-auto border border-neutral-700">
          {todos.length === 0 && (
            <p className="text-neutral-400 text-center mt-10">
              No tasks yet. Add your first task above.
            </p>
          )}

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center py-2 border-b border-neutral-700"
            >
              {editingId === todo.id ? (
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleUpdate(todo.id);
                  }}
                  className="flex-1 px-2 py-1 mr-3 rounded bg-neutral-700 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                />
              ) : (
                <span className="ml-3">{todo.title}</span>
              )}
              <div className="flex gap-3">
                {editingId === todo.id ? (
                  <button
                    onClick={() => handleUpdate(todo.id)}
                    className="px-4 py-1 bg-green-600 rounded hover:bg-green-700 text-white transition duration-200"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="px-4 py-1 bg-blue-600 rounded hover:bg-blue-700 text-white transition duration-200"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="px-4 py-1 bg-red-600 rounded hover:bg-red-700 text-white transition duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
