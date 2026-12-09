
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addSubject,
  deleteSubject,
} from "../features/subjects/subjectsSlice";
import { Plus, BookOpen, Trash2 } from "lucide-react";

const subjectColors = ["#14b8a6", "#8b5cf6", "#f59e0b", "#ec4899", "#3b82f6"];

export default function SubjectPanel() {
  const dispatch = useDispatch();
  const subjects = useSelector((state) => state.subjects.items);
  const tasks = useSelector((state) => state.tasks.items);
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return;
    dispatch(
      addSubject({
        name: name.trim(),
        color: subjectColors[subjects.length % subjectColors.length],
      })
    );
    setName("");
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ORGANIZE</p>
          <h2>My subjects</h2>
        </div>
        <span className="count-pill">{subjects.length} subjects</span>
      </div>

      <form className="inline-form" onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Add a subject..."
          aria-label="Subject name"
        />
        <button className="button button-primary" type="submit">
          <Plus size={17} /> Add
        </button>
      </form>

      <div className="subject-list">
        {subjects.length === 0 ? (
          <p className="muted">No subjects yet. Add your first subject.</p>
        ) : (
          subjects.map((subject) => {
            const subjectTasks = tasks.filter(
              (task) => task.subjectId === subject.id
            );

            return (
              <div className="subject-item" key={subject.id}>
                <div
                  className="subject-symbol"
                  style={{ backgroundColor: subject.color }}
                >
                  <BookOpen size={18} />
                </div>

                <div className="subject-info">
                  <strong>{subject.name}</strong>
                  <span>{subjectTasks.length} tasks</span>
                </div>

                <button
                  className="icon-button danger"
                  onClick={() => dispatch(deleteSubject(subject.id))}
                  aria-label={`Delete ${subject.name}`}
                  title="Delete subject and its tasks"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
