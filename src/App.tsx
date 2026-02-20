import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import Login from "./pages/Login";
import UserHome from "./pages/UserHome";
import Transactions from "./pages/Transactions";
import AdminHome from "./pages/AdminHome";
import Users from "./pages/Users";

function App() {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <BrowserRouter>
      <Routes>
        {!user ? (
          <Route path="*" element={<Login />} /> // ❌ Login inside Router
        ) : user.role === "user" ? (
          <>
            <Route path="/" element={<UserHome />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          <>
            <Route path="/" element={<AdminHome />} />
            <Route path="/users" element={<Users />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;