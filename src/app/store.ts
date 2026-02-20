import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import  type { AuthState } from "../features/auth/authSlice";

// Load from localStorage
const loadState = (): { auth: AuthState } | undefined => {
  try {
    // Clear stale localStorage on app start
    localStorage.removeItem("app_state");
    return undefined;
  } catch (err) {
    return undefined;
  }
};

// Save to localStorage
const saveState = (state: any) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("app_state", serializedState);
  } catch {}
};

const rootReducer = combineReducers({
  auth: authReducer
});

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState()
});

// Persist to localStorage on any state change
store.subscribe(() => {
  saveState({
    auth: store.getState().auth
  });
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;