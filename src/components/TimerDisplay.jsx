
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  startTimer,
  pauseTimer,
  resumeTimer,
  timerStopped,
  plannedMinutesChanged,
} from "../features/timer/timerSlice";
import { sessionAdded } from "../features/sessions/sessionsSlice";
import { Play, Pause, Square, Timer } from "lucide-react";

export default function TimerDisplay() {
  const dispatch = useDispatch();
  const timer = useSelector((state) => state.timer);
  const [minutes, setMinutes] = useState(timer.plannedMinutes || 25);
  const [now, setNow] = useState(Date.now());
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!timer.isRunning) return;

    intervalRef.current = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalRef.current);
  }, [timer.isRunning]);

  const elapsed = timer.startedAt
    ? Math.max(0, Math.floor((now - timer.startedAt) / 1000))
    : 0;

  const plannedSeconds = (timer.plannedMinutes || minutes) * 60;
  const remaining = timer.isPaused
    ? Math.max(0, timer.remainingSeconds ?? plannedSeconds)
    : Math.max(0, plannedSeconds - elapsed);

  const displayMinutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const displaySeconds = String(remaining % 60).padStart(2, "0");
  const progress = Math.min(100, (elapsed / plannedSeconds) * 100);

  function handleStart() {
    dispatch(plannedMinutesChanged(Number(minutes)));
    dispatch(startTimer({ plannedMinutes: Number(minutes) }));
    setNow(Date.now());
  }

  function handlePause() {
    dispatch(pauseTimer({ remainingSeconds: remaining }));
  }

  function handleResume() {
    dispatch(resumeTimer({ remainingSeconds: remaining }));
    setNow(Date.now());
  }

  function handleStop() {
    const durationSeconds = Math.min(elapsed, plannedSeconds);
    if (durationSeconds > 0) {
      dispatch(
        sessionAdded({
          duration: Math.max(1, Math.round(durationSeconds / 60)),
          durationSeconds,
          subject: "Study session",
        })
      );
    }
    dispatch(timerStopped());
    setNow(Date.now());
  }

  return (
    <section className="panel timer-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FOCUS TIME</p>
          <h2>Study timer</h2>
        </div>
        <Timer size={22} />
      </div>

      <div className="timer-circle">
        <div className="timer-content">
          <strong>{displayMinutes}:{displaySeconds}</strong>
          <span>{timer.isRunning ? "Stay focused" : "Ready to focus?"}</span>
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="timer-settings">
        <label htmlFor="study-minutes">Minutes</label>
        <input
          id="study-minutes"
          type="number"
          min="1"
          max="180"
          value={minutes}
          disabled={timer.isRunning}
          onChange={(event) => setMinutes(event.target.value)}
        />
      </div>

      <div className="timer-actions">
        {!timer.isRunning && !timer.isPaused && (
          <button className="button button-primary" onClick={handleStart}>
            <Play size={17} /> Start
          </button>
        )}

        {timer.isRunning && (
          <button className="button button-primary" onClick={handlePause}>
            <Pause size={17} /> Pause
          </button>
        )}

        {timer.isPaused && (
          <button className="button button-primary" onClick={handleResume}>
            <Play size={17} /> Resume
          </button>
        )}

        {(timer.isRunning || timer.isPaused) && (
          <button className="button button-outline" onClick={handleStop}>
            <Square size={16} /> Finish
          </button>
        )}
      </div>
    </section>
  );
}
