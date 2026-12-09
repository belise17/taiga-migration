
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isRunning: false,
  isPaused: false,
  plannedMinutes: 25,
  startedAt: null,
  remainingSeconds: null,
};

const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    startTimer: (state, action) => {
      const minutes = Number(
        action.payload?.plannedMinutes || state.plannedMinutes || 25
      );

      state.plannedMinutes = minutes;
      state.startedAt = Date.now();
      state.remainingSeconds = minutes * 60;
      state.isRunning = true;
      state.isPaused = false;
    },

    pauseTimer: (state, action) => {
      state.remainingSeconds = action.payload.remainingSeconds;
      state.isRunning = false;
      state.isPaused = true;
    },

    resumeTimer: (state, action) => {
      const remaining = action.payload.remainingSeconds;
      const totalSeconds = state.plannedMinutes * 60;
      const elapsedSeconds = totalSeconds - remaining;

      state.startedAt = Date.now() - elapsedSeconds * 1000;
      state.remainingSeconds = remaining;
      state.isRunning = true;
      state.isPaused = false;
    },

    timerStopped: () => initialState,

    plannedMinutesChanged: (state, action) => {
      if (!state.isRunning && !state.isPaused) {
        state.plannedMinutes = Number(action.payload);
      }
    },
  },
});

export const {
  startTimer,
  pauseTimer,
  resumeTimer,
  timerStopped,
  plannedMinutesChanged,
} = timerSlice.actions;

export default timerSlice.reducer;
