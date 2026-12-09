
import { createSlice, nanoid } from "@reduxjs/toolkit";
import { logout } from "../auth/authSlice";
import { subjectDeleted } from "../subjects/subjectsSlice";

const initialState = {
  items: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: ({ title, subjectId, priority }) => ({
        payload: {
          id: nanoid(),
          title,
          subjectId: subjectId || null,
          priority: priority || "medium",
          completed: false,
          createdAt: new Date().toISOString(),
        },
      }),
    },

    deleteTask: (state, action) => {
      state.items = state.items.filter(
        (task) => task.id !== action.payload
      );
    },

    toggleTask: (state, action) => {
      const task = state.items.find(
        (item) => item.id === action.payload
      );

      if (task) {
        task.completed = !task.completed;
      }
    },

    updateTaskStatus: (state, action) => {
      const { id, completed } = action.payload;
      const task = state.items.find((item) => item.id === id);

      if (task) {
        task.completed = completed;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(subjectDeleted, (state, action) => {
        state.items = state.items.filter(
          (task) => task.subjectId !== action.payload
        );
      })
      .addCase(logout, () => initialState);
  },
});

export const {
  addTask,
  deleteTask,
  toggleTask,
  updateTaskStatus,
} = tasksSlice.actions;

export default tasksSlice.reducer;
