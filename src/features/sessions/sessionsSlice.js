
import { createSlice, nanoid } from "@reduxjs/toolkit";
import { logout } from "../auth/authSlice";

const initialState = {
  items: [],
};

const sessionsSlice = createSlice({
  name: "sessions",
  initialState,
  reducers: {
    sessionAdded: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },
      prepare: (session) => ({
        payload: {
          id: nanoid(),
          subject: session.subject || "Study session",
          duration: session.duration || 0,
          durationSeconds: session.durationSeconds || 0,
          createdAt: new Date().toISOString(),
        },
      }),
    },

    clearSessions: (state) => {
      state.items = [];
    },
  },

  extraReducers: (builder) => {
    builder.addCase(logout, () => initialState);
  },
});

export const { sessionAdded, clearSessions } = sessionsSlice.actions;
export default sessionsSlice.reducer;
