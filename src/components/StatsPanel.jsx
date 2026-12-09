
import { useSelector } from "react-redux";
import { CheckCircle2, ListTodo, BookOpen, Clock3 } from "lucide-react";

export default function StatsPanel() {
  const tasks = useSelector((state) => state.tasks.items);
  const subjects = useSelector((state) => state.subjects.items);
  const sessions = useSelector((state) => state.sessions.items);

  const completed = tasks.filter((task) => task.completed).length;
  const totalMinutes = sessions.reduce(
    (total, session) => total + (session.duration || 0),
    0
  );

  const stats = [
    {
      label: "Total tasks",
      value: tasks.length,
      icon: ListTodo,
      color: "teal",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "Subjects",
      value: subjects.length,
      icon: BookOpen,
      color: "purple",
    },
    {
      label: "Study minutes",
      value: totalMinutes,
      icon: Clock3,
      color: "orange",
    },
  ];

  return (
    <section className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
            </div>
          </article>
        );
      })}
    </section>
  );
}
