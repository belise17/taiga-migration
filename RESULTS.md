
# Twiga – Workshop Results

## Workshop Information

- Course: Advanced Frontend Web Development
- Week: 10
- Workshop: 2
- Project: Twiga Study Planner
- Main Topic: Migrating Context API and useReducer to Redux Toolkit

## Project Objectives

The main objective was to migrate the Twiga study planner application from Context API and useReducer to Redux Toolkit.

## Implemented Features

- [x] Centralized Redux store using configureStore.
- [x] Feature-based Redux slices.
- [x] React Redux Provider integration.
- [x] Reading state using useSelector.
- [x] Dispatching actions using useDispatch.
- [x] Study task management.
- [x] Subject management.
- [x] Study timer interface.
- [x] Study session history.
- [x] Application theme switching.
- [x] LocalStorage persistence.

## Redux Slices

| Slice | Purpose |
|---|---|
| authSlice | Handles authentication state |
| tasksSlice | Manages study tasks |
| subjectsSlice | Manages subjects |
| timerSlice | Manages timer state |
| sessionsSlice | Stores study sessions |
| uiSlice | Manages interface preferences |

## Testing Checklist

- [ ] Application starts successfully.
- [ ] User can add a task.
- [ ] User can complete a task.
- [ ] User can delete a task.
- [ ] User can search and filter tasks.
- [ ] User can add and delete subjects.
- [ ] Timer starts and pauses correctly.
- [ ] Completed sessions appear in history.
- [ ] Theme switching works.
- [ ] Data persistence works after refreshing.
- [ ] Production build succeeds.
- [ ] Redux DevTools displays dispatched actions.

## Migration Benefits

1. Centralized application state.
2. Better organization through feature slices.
3. Less repetitive Redux code.
4. Easier debugging with Redux DevTools.
5. More predictable state updates.
6. Improved maintainability.

## Challenges and Future Improvements

- Add automated tests for reducers and components.
- Improve timer accuracy and automatic completion.
- Add stronger authentication.
- Improve accessibility.
- Add more detailed study analytics.

## Build Verification

Run:

```bash
npm run build
```

Record your actual result:

- Build status:
- Testing date:
- Errors encountered:

## Conclusion

The Twiga project demonstrates the migration from Context API and useReducer to Redux Toolkit.

The new architecture organizes application state into feature-based slices and makes state management easier to maintain and debug.
