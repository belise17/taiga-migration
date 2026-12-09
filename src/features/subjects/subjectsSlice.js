
import { createSlice, nanoid } from "@reduxjs/toolkit";
import { logout } from "../auth/authSlice";

const initialState = {
  items: [],
};

const subjectsSlice = createSlice({
  name: "subjects",
  initialState,
  reducers: {
    addSubject: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: ({ name, color }) => ({
        payload: {
          id: nanoid(),
          name,
          color: color || "#14b8a6",
        },
      }),
    },
    deleteSubject: (state, action) => {
      state.items = state.items.filter(
        (subject) => subject.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout, () => initialState);
  },
});

export const { addSubject, deleteSubject } = subjectsSlice.actions;
export const subjectDeleted = deleteSubject;
export default subjectsSlice.reducer;
