import { createSlice,} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../data/mockData";
import { allUsers } from "../../data/mockData";

export interface AuthState {
  user: User | null;
  users: User[];
}

const initialState: AuthState = {
  user: null,
  users: allUsers
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ username: string; password: string }>
    ) => {
      console.log("Login reducer called with:", action.payload);
      console.log("Available users:", state.users.map(u => ({ username: u.username, role: u.role })));
      
      const foundUser = state.users.find(
        (u) =>
          u.username === action.payload.username &&
          u.password === action.payload.password
      );

      console.log("Found user:", foundUser ? { username: foundUser.username, role: foundUser.role } : "NOT FOUND");
      
      if (foundUser) {
        state.user = { ...foundUser };
      }
    },

    logout: (state) => {
      state.user = null;
    },

    deleteUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((u) => u.id !== action.payload);

      if (state.user?.id === action.payload) {
        state.user = null;
      }
    }
  }
});

export const { login, logout, deleteUser } = authSlice.actions;
export default authSlice.reducer;