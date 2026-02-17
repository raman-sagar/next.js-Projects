"use client";
import { useState, useEffect, useMemo } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // 3. Persistence: Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("todo-test-data");
    if (saved) setTodos(JSON.parse(saved));
    setIsLoaded(true);
  }, []);

  // 3. Persistence: Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todo-test-data", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  // 2. Live Counts: Derived State using useMemo
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((item) => item.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [todos]);

  // 1. Basic Todo Logic
  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(), // Unique ID
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // 4. Constraint Change: Only one can be complete at a time
  const toggleTodo = (id) => {
    let markTodo = todos.map((todo) => {
      if (todo.id === id) {
        // If we are marking this as true, uncheck all others
        const newState = !todo.completed;
        if (newState) {
          return { ...todo, completed: true };
        }
        return { ...todo, completed: false };
      }
      // If another item is being completed, this one must become false
      return { ...todo, completed: false };
    });
    setTodos(markTodo);
  };

  if (!isLoaded) {
    return (
      <div className="loading-div">
        <span className="loader"></span>
        <p className="loader-text">Loading...</p>
      </div>
    );
  }

  return (
    <main className="main-container">
      <h1 className="todo-heading">Next.js Todo-List</h1>

      {/* 2. Live Counts Display */}
      <div className="stats-div">
        <div className="total">Total: {stats.total}</div>
        <div className="done">Done: {stats.completed}</div>
        <div className="pending">Pending: {stats.pending}</div>
      </div>

      <form onSubmit={addTodo} className="flex gap-2 mb-6">
        <input
          type="text"
          className="input-field"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className="add-button">Add</button>
      </form>

      <ul className="space-y-3">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-items">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="w-5 h-5 accent-blue-600"
              />
              <span
                className={
                  todo.completed
                    ? "line-through text-slate-400"
                    : "text-slate-700"
                }
              >
                {todo.text}
              </span>
            </div>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="delete-button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="text-center text-slate-400 mt-4 italic">No todos yet!</p>
      )}
    </main>
  );
}
