import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrash, FaEdit, FaMoon, FaSun } from "react-icons/fa";
import type { RootState, AppDispatch } from "../app/store";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodo,
  setFilter,
} from "../features/todos/todoSlice";
import "./TodoApp.css";

const TodoApp = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { todos, filter } = useSelector(
    (state: RootState) => state.todos
  );

  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  const handleAdd = () => {
    if (!input.trim()) return;

    if (editingId) {
      dispatch(editTodo({ id: editingId, text: input }));
      setEditingId(null);
    } else {
      dispatch(addTodo(input));
    }

    setInput("");
  };

  return (
    <div className={`todo-container ${darkMode ? "dark" : ""}`}>
      <div className="top-bar">
        <h2>Todo App</h2>
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>

      <div className="input-section">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={handleAdd}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <div className="filters">
        {["all", "active", "completed"].map(type => (
          <button
            key={type}
            className={filter === type ? "active-filter" : ""}
            onClick={() =>
              dispatch(setFilter(type as any))
            }
          >
            {type}
          </button>
        ))}
      </div>

      <p className="counter">
        {activeCount} task{activeCount !== 1 && "s"} left
      </p>

      <ul>
        <AnimatePresence>
          {filteredTodos.map(todo => (
            <motion.li
              key={todo.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <span
                onClick={() =>
                  dispatch(toggleTodo(todo.id))
                }
                className={
                  todo.completed ? "completed" : ""
                }
              >
                {todo.text}
              </span>

              <div className="actions">
                <FaEdit
                  className="icon edit"
                  onClick={() => {
                    setEditingId(todo.id);
                    setInput(todo.text);
                  }}
                />
                <FaTrash
                  className="icon delete"
                  onClick={() =>
                    dispatch(deleteTodo(todo.id))
                  }
                />
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
};

export default TodoApp;
