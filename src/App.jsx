
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import SubjectPanel from "./components/SubjectPanel";
import TimerDisplay from "./components/TimerDisplay";
import StatsPanel from "./components/StatsPanel";
import SessionHistory from "./components/SessionHistory";
import useThemeEffect from "./hooks/useThemeEffect";

export default function App() {
  useThemeEffect();

  return (
    <div className="app-shell">
      <Header />

      <main className="dashboard">
        <section className="hero">
          <div>
            <p className="eyebrow">YOUR PERSONAL STUDY SPACE</p>
            <h1>Make today <span>count.</span></h1>
            <p>Plan your learning, stay focused, and track your progress.</p>
          </div>
          <div className="hero-decoration">TWIGA</div>
        </section>

        <StatsPanel />

        <div className="main-grid">
          <div className="main-column">
            <TaskList />
            <SessionHistory />
          </div>

          <aside className="side-column">
            <TimerDisplay />
            <SubjectPanel />
          </aside>
        </div>

        <footer className="footer">
          <p>Twiga Study Planner · Built with React and Redux Toolkit</p>
        </footer>
      </main>
    </div>
  );
}
