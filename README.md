
# Twiga – Study Planner

Twiga is a modern study planner application designed to help students organize their learning activities, manage study tasks, track subjects, and monitor study sessions.

## Features

- Add, complete, and delete study tasks.
- Search and filter tasks.
- Organize tasks by subjects.
- Set task priorities: Low, Medium, High.
- Study focus timer with start, pause, resume, and finish.
- Track completed study sessions.
- View learning statistics.
- Switch between Dark Mode and Light Mode.
- Persist application data using localStorage.

## Technologies Used

- React 19
- Vite
- Redux Toolkit
- React Redux
- React Router
- Lucide React
- CSS3
- JavaScript ES6+

## Project Structure

```text
src/
├── app/
│   └── store.js
├── features/
│   ├── auth/
│   │   └── authSlice.js
│   ├── tasks/
│   │   └── tasksSlice.js
│   ├── subjects/
│   │   └── subjectsSlice.js
│   ├── timer/
│   │   └── timerSlice.js
│   ├── sessions/
│   │   └── sessionsSlice.js
│   └── ui/
│       └── uiSlice.js
├── components/
├── hooks/
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

Clone the repository or download the project.

Install dependencies:

```bash
npm install
```

## Run the Application

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Production Build

```bash
npm run build
```

## Redux Toolkit Architecture

The application uses Redux Toolkit for centralized state management.

| Redux Slice | Responsibility |
|---|---|
| authSlice | User authentication state |
| tasksSlice | Study task management |
| subjectsSlice | Subject management |
| timerSlice | Study timer management |
| sessionsSlice | Study session history |
| uiSlice | Theme and UI preferences |

## State Management Concepts

- `configureStore()` creates the Redux store.
- `createSlice()` defines reducers and actions.
- `Provider` makes the store available to React components.
- `useSelector()` reads Redux state.
- `useDispatch()` dispatches Redux actions.
- Redux DevTools helps inspect actions and state updates.

## Learning Objectives

This project demonstrates how to migrate a React application from Context API and useReducer to Redux Toolkit.

It also demonstrates feature-based state organization, reusable components, persistent state, and centralized application management.

## Developer

Advanced Frontend Web Development  
Week 10 – Workshop 2  
Project: Twiga Study Planner
