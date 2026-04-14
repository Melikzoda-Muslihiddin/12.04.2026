import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSeedTasks,
  addTask,
  moveTask,
  removeTask,
} from "./features/board/boardSlice";

const columns = [
  { key: "todo", title: "Todo" },
  { key: "doing", title: "Doing" },
  { key: "done", title: "Done" },
];

export default function App() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.board);
  const [title, setTitle] = useState("");

  useEffect(() => {
    dispatch(fetchSeedTasks());
  }, [dispatch]);

  const handleAdd = (event) => {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    dispatch(addTask(value));
    setTitle("");
  };

  return (
    <div className="kanban-page">
      <header className="kanban-header">
        <div>
          <h1>Todo Kanban RTK</h1>
          <p>Async seed loading + board movement with Redux Toolkit</p>
        </div>
        <form onSubmit={handleAdd} className="inline-form">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New board task"
          />
          <button type="submit">Add</button>
        </form>
      </header>

      {status === "loading" && <div className="loading">Loading starter tasks...</div>}

      <main className="board-grid">
        {columns.map((column) => {
          const tasks = items.filter((task) => task.status === column.key);
          return (
            <section key={column.key} className="column">
              <div className="column-head">
                <h2>{column.title}</h2>
                <span>{tasks.length}</span>
              </div>

              <div className="column-list">
                {tasks.map((task) => (
                  <article key={task.id} className="task-card">
                    <h3>{task.title}</h3>
                    <div className="task-actions">
                      {column.key !== "todo" && (
                        <button onClick={() => dispatch(moveTask({ id: task.id, direction: -1 }))}>
                          Back
                        </button>
                      )}
                      {column.key !== "done" && (
                        <button onClick={() => dispatch(moveTask({ id: task.id, direction: 1 }))}>
                          Next
                        </button>
                      )}
                      <button className="danger" onClick={() => dispatch(removeTask(task.id))}>
                        Delete
                      </button>
                    </div>
                  </article>
                ))}

                {tasks.length === 0 && <div className="ghost">Empty column</div>}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
