
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTask,
  deleteTask,
  toggleTask,
  updateTaskStatus,
} from "../features/tasks/tasksSlice";
import { Plus, Search, Trash2, CheckCircle2, Circle } from "lucide-react";

export default function TaskList() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);
  const subjects = useSelector((state) => state.subjects.items);

  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [priority, setPriority] = useState("medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "completed" && task.completed) ||
        (filter === "pending" && !task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    dispatch(
      addTask({
        title: title.trim(),
        subjectId: subjectId || null,
        priority,
      })
    );

    setTitle("");
    setPriority("medium");
  }

  function getSubjectName(id) {
    return subjects.find((subject) => subject.id === id)?.name || "General";
  }

  return (
    <section className="panel task-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR WORK</p>
          <h2>Study tasks</h2>
        </div>
        <span className="count-pill">{tasks.length} tasks</span>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What do you need to study?"
          aria-label="Task title"
        />

        <select
          value={subjectId}
          onChange={(event) => setSubjectId(event.target.value)}
          aria-label="Choose subject"
        >
          <option value="">General</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Choose priority"
        >
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>

        <button className="button button-primary" type="submit">
          <Plus size={17} /> Add
        </button>
      </form>

      <div className="task-tools">
        <label className="search-box">
          <Search size={17} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks..."
          />
        </label>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          aria-label="Filter tasks"
        >
          <option value="all">All tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <Circle size={28} />
            <p>No tasks found. Add a study task to get started.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <article className="task-item" key={task.id}>
              <button
                className="complete-button"
                onClick={() => dispatch(toggleTask(task.id))}
                aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
              >
                {task.completed ? (
                  <CheckCircle2 className="completed-icon" />
                ) : (
                  <Circle />
                )}
              </button>

              <div className="task-info">
                <h3 className={task.completed ? "task-done" : ""}>
                  {task.title}
                </h3>
                <p>{getSubjectName(task.subjectId)}</p>
              </div>

              <span className={`priority priority-${task.priority}`}>
                {task.priority}
              </span>

              <button
                className="icon-button danger"
                onClick={() => dispatch(deleteTask(task.id))}
                aria-label="Delete task"
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
