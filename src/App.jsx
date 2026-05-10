import React, { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, Check, X, Moon, Sun, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["All", "Work", "Personal", "Shopping", "Urgent"];

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("modern-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Personal");
  const [filter, setFilter] = useState("All");
  const [isDark, setIsDark] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Dark Mode Persistence
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("modern-tasks", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      category,
      progress: 0, // Individual task progress
    };
    setTodos([newTodo, ...todos]);
    setInput("");
  };

  const updateProgress = (id, value) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, progress: value, completed: value === 100 } : t,
      ),
    );
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, progress: !t.completed ? 100 : 0 }
          : t,
      ),
    );
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    setTodos(
      todos.map((t) => (t.id === editingId ? { ...t, text: editText } : t)),
    );
    setEditingId(null);
  };

  // Progress Calculation: Average of all task progress
  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    percent: todos.length
      ? Math.round(
          todos.reduce((acc, curr) => acc + curr.progress, 0) / todos.length,
        )
      : 0,
  };

  const filteredTodos = todos.filter(
    (t) => filter === "All" || t.category === filter,
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 p-4 md:p-8 font-sans">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Daily Focus
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Stay organized and productive
            </p>
          </div>
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-3 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-yellow-400"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {/* Progress Dashboard */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-center items-center">
            <div className="relative flex items-center justify-center">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="transparent"
                  className="text-slate-100 dark:text-slate-800"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="transparent"
                  strokeDasharray="175.9"
                  initial={{ strokeDashoffset: 175.9 }}
                  animate={{
                    strokeDashoffset: 175.9 - (175.9 * stats.percent) / 100,
                  }}
                  className="text-indigo-500"
                />
              </svg>
              <span className="absolute text-sm font-bold dark:text-white">
                {stats.percent}%
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-2">
              Overall Done
            </p>
          </div>

          <div className="md:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                Category Load
              </h3>
              <span className="text-[10px] bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 px-2 py-1 rounded-md">
                {stats.total} Total Tasks
              </span>
            </div>
            <div className="flex h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              {CATEGORIES.slice(1).map((cat, index) => {
                const count = todos.filter((t) => t.category === cat).length;
                const width = stats.total > 0 ? (count / stats.total) * 100 : 0;
                const colors = [
                  "bg-blue-400",
                  "bg-purple-400",
                  "bg-pink-400",
                  "bg-orange-400",
                ];
                return (
                  <motion.div
                    key={cat}
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    className={`${colors[index % colors.length]} h-full border-r border-white dark:border-slate-900 last:border-none`}
                  />
                );
              })}
            </div>
            <div className="flex gap-4 mt-3 overflow-x-auto no-scrollbar">
              {CATEGORIES.slice(1).map((cat, index) => {
                const colors = [
                  "bg-blue-400",
                  "bg-purple-400",
                  "bg-pink-400",
                  "bg-orange-400",
                ];
                return (
                  <div
                    key={cat}
                    className="flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${colors[index % colors.length]}`}
                    />
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {cat}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Status Cards */}
        <div className="flex gap-4 mb-8">
          <div className="flex-1 bg-emerald-50 dark:bg-emerald-900/10 p-3 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-3">
            <div className="p-2 bg-emerald-500 rounded-lg text-white">
              <Check size={16} />
            </div>
            <div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                Finished
              </p>
              <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300 leading-none">
                {stats.completed}
              </p>
            </div>
          </div>
          <div className="flex-1 bg-amber-50 dark:bg-amber-900/10 p-3 rounded-2xl border border-amber-100 dark:border-amber-900/30 flex items-center gap-3">
            <div className="p-2 bg-amber-500 rounded-lg text-white">
              <Plus size={16} />
            </div>
            <div>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                Active Tasks
              </p>
              <p className="text-lg font-bold text-amber-700 dark:text-amber-300 leading-none">
                {stats.total - stats.completed}
              </p>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              className="flex-1 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white transition-all"
              placeholder="What's the plan?"
            />
            <button
              onClick={addTask}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
            >
              <Plus size={24} />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORIES.slice(1).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${category === cat ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200 border-indigo-200 dark:border-indigo-700" : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800"} border`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Filter List */}
        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
          <Filter size={16} />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`hover:text-indigo-500 ${filter === cat ? "text-indigo-600 font-bold" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTodos.map((todo) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={todo.id}
                className="group flex flex-col p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-4 flex-1">
                    <button
                      onClick={() => toggleComplete(todo.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${todo.completed ? "bg-emerald-500 border-emerald-500" : "border-slate-300 dark:border-slate-600"}`}
                    >
                      {todo.completed && (
                        <Check size={14} className="text-white" />
                      )}
                    </button>

                    {editingId === todo.id ? (
                      <input
                        autoFocus
                        className="bg-slate-50 dark:bg-slate-800 dark:text-white p-1 rounded outline-none w-full"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      />
                    ) : (
                      <div className="flex flex-col">
                        <span
                          className={`text-slate-700 dark:text-slate-200 font-medium ${todo.completed ? "line-through text-slate-400" : ""}`}
                        >
                          {todo.text}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400">
                          {todo.category}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEdit(todo)}
                      className="p-2 text-slate-400 hover:text-indigo-500"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="p-2 text-slate-400 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Individual Task Progress Slider */}
                <div className="flex items-center gap-3 px-10">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={todo.progress}
                    onChange={(e) =>
                      updateProgress(todo.id, parseInt(e.target.value))
                    }
                    className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <span className="text-[10px] font-bold text-slate-400 w-8 text-right">
                    {todo.progress}%
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
