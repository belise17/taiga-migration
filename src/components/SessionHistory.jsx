
import { useDispatch, useSelector } from "react-redux";
import { clearSessions } from "../features/sessions/sessionsSlice";
import { Clock, Trash2 } from "lucide-react";

export default function SessionHistory() {
  const dispatch = useDispatch();
  const sessions = useSelector((state) => state.sessions.items);

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR PROGRESS</p>
          <h2>Session history</h2>
        </div>

        {sessions.length > 0 && (
          <button
            className="icon-button danger"
            onClick={() => dispatch(clearSessions())}
            aria-label="Clear session history"
            title="Clear history"
          >
            <Trash2 size={17} />
          </button>
        )}
      </div>

      {sessions.length === 0 ? (
        <div className="empty-state">
          <Clock size={28} />
          <p>Your completed study sessions will appear here.</p>
        </div>
      ) : (
        <div className="session-list">
          {sessions.map((session) => (
            <article className="session-item" key={session.id}>
              <div className="session-icon"><Clock size={18} /></div>
              <div className="session-info">
                <strong>{session.subject || "Study session"}</strong>
                <span>
                  {new Date(session.createdAt).toLocaleString()}
                </span>
              </div>
              <strong className="session-duration">
                {session.duration} min
              </strong>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
