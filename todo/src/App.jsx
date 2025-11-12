import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [deleted, setDeleted] = useState([]);
  const [page, setPage] = useState("active");
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    setTodos(JSON.parse(localStorage.getItem("todos")) || []);
    setDeleted(JSON.parse(localStorage.getItem("deleted")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("deleted", JSON.stringify(deleted));
  }, [deleted]);

  const addTodo = () => {
    if (!text.trim()) return;
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTodo = (id) => {
    const toDelete = todos.find(t => t.id === id);
    if (toDelete) {
      setDeleted([...deleted, toDelete]);
      setTodos(todos.filter(t => t.id !== id));
    }
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, text: editText } : t
    ));
    setEditId(null);
    setEditText("");
  };

  const clearCompleted = () => {
    const completed = todos.filter(t => t.completed);
    setDeleted([...deleted, ...completed]);
    setTodos(todos.filter(t => !t.completed));
  };

  const activeTasks = todos.filter(t => !t.completed);
  const completedTasks = todos.filter(t => t.completed);

  const renderPage = () => {
    if (page === "active") {
      return (
        <>
          <h2>Create a Task</h2>
          <div className="add-task">
            <input
              type="text"
              placeholder="Add a task..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
            />
            <button onClick={addTodo}>Add</button>
          </div>

          {activeTasks.length === 0 ? (
            <p className="empty">No active tasks </p>
          ) : (
            activeTasks.map((t) => (
              <div key={t.id} className="task-item">
                {editId === t.id ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && saveEdit(t.id)}
                    />
                    <button onClick={() => saveEdit(t.id)}>Save</button>
                  </>
                ) : (
                  <>
                    <span>{t.text}</span>
                    <div className="task-actions">
                      <button className="complete" onClick={() => toggleComplete(t.id)}>
                        Complete
                      </button>
                      <button onClick={() => startEdit(t.id, t.text)}>Edit</button>
                      <button className="delete" onClick={() => deleteTodo(t.id)}>
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </>
      );
    }

    if (page === "completed") {
      return (
        <>
          <h2>Completed Tasks</h2>
          {completedTasks.length === 0 ? (
            <p className="empty">No completed tasks yet</p>
          ) : (
            <>
              {completedTasks.map((t) => (
                <div key={t.id} className="task-item completed">
                  <span>{t.text}</span>
                  <div className="task-actions">
                    <button onClick={() => toggleComplete(t.id)}>Undo</button>
                    <button className="delete" onClick={() => deleteTodo(t.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              <button className="clear" onClick={clearCompleted}>
                Clear All Completed
              </button>
            </>
          )}
        </>
      );
    }

    if (page === "deleted") {
      return (
        <>
          <h2>Deleted Tasks</h2>
          {deleted.length === 0 ? (
            <p className="empty">No deleted tasks </p>
          ) : (
            deleted.map((t) => (
              <div key={t.id} className="task-item deleted-task">
                <span>{t.text}</span>
              </div>
            ))
          )}
        </>
      );
    }
  };

  return (
    <div>
      <div className="nav-tasks">
        <h3>TO DO LIST</h3>
        <button
          className={page === "active" ? "active-tab" : ""}
          onClick={() => setPage("active")}
        >
          Create Tasks
        </button>
        <button
          className={page === "completed" ? "active-tab" : ""}
          onClick={() => setPage("completed")}
        >
          Completed Tasks
        </button>
        <button
          className={page === "deleted" ? "active-tab" : ""}
          onClick={() => setPage("deleted")}
        >
          Deleted Tasks
        </button>
      </div>

      <div className="page-container">{renderPage()}</div>
    </div>
  );
}
