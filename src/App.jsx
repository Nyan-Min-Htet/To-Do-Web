import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, Moon, Sun, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['All', 'Work', 'Personal', 'Shopping', 'Urgent'];

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('modern-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Personal');
  const [filter, setFilter] = useState('All');
  const [isDark, setIsDark] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Dark Mode Persistence
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('modern-tasks', JSON.stringify(todos));
  }, [todos]);

  // Functions
  const addTask = () => {
    if (!input.trim()) return;
    const newTodo = { id: Date.now(), text: input, completed: false, category };
    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    setTodos(todos.map(t => t.id === editingId ? { ...t, text: editText } : t));
    setEditingId(null);
  };

  // Progress Calculation
  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    percent: todos.length ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0
  };

  const filteredTodos = todos.filter(t => filter === 'All' || t.category === filter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 p-4 md:p-8 font-sans">
      <div className="max-w-2xl mx-auto">
        
        {/* Header & Dark Mode Toggle */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Daily Focus</h1>
            <p className="text-slate-500 dark:text-slate-400">Stay organized and productive</p>
          </div>
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-3 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-yellow-400"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {/* Progress Bar Section */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 mb-8">
          <div className="flex justify-between mb-2 items-end">
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Task Progress</span>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stats.percent}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${stats.percent}%` }}
              className="h-full bg-indigo-500 rounded-full"
            />
          </div>
          <p className="text-xs text-slate-400 mt-3">{stats.completed} of {stats.total} tasks completed</p>
        </section>

        {/* Add Task Area */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              className="flex-1 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white transition-all"
              placeholder="What needs to be done?"
            />
            <button 
              onClick={addTask}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
            >
              <Plus size={24} />
            </button>
          </div>
          
          {/* Category Selector for New Task */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORIES.slice(1).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                  category === cat 
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200 border-indigo-200 dark:border-indigo-700' 
                  : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                } border`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Filter & List */}
        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
           <Filter size={16} />
           {CATEGORIES.map(cat => (
             <button 
               key={cat} 
               onClick={() => setFilter(cat)}
               className={`hover:text-indigo-500 ${filter === cat ? 'text-indigo-600 font-bold' : ''}`}
             >
               {cat}
             </button>
           ))}
        </div>

        <div className="space-y-3">
          <AnimatePresence mode='popLayout'>
            {filteredTodos.map(todo => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={todo.id}
                className="group flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4 flex-1">
                  <button 
                    onClick={() => toggleComplete(todo.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      todo.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {todo.completed && <Check size={14} className="text-white" />}
                  </button>
                  
                  {editingId === todo.id ? (
                    <input 
                      autoFocus
                      className="bg-slate-50 dark:bg-slate-800 dark:text-white p-1 rounded outline-none w-full"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onBlur={saveEdit}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                    />
                  ) : (
                    <div className="flex flex-col">
                      <span className={`text-slate-700 dark:text-slate-200 transition-all ${todo.completed ? 'line-through text-slate-400 dark:text-slate-600' : ''}`}>
                        {todo.text}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400">{todo.category}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => startEdit(todo)} className="p-2 text-slate-400 hover:text-indigo-500 transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => deleteTodo(todo.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}