
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import tasksReducer from "../features/tasks/tasksSlice";
import subjectsReducer from "../features/subjects/subjectsSlice";
import timerReducer from "../features/timer/timerSlice";
import sessionsReducer from "../features/sessions/sessionsSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
    ui: uiReducer,
  },
});
