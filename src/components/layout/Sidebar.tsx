import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

export default function Sidebar() {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="w-60 h-screen bg-gray-100 border-r p-4 space-y-4">
      <Link to="/" className="block font-medium hover:text-blue-500">
        Home
      </Link>

      {user?.role === "user" && (
        <Link
          to="/transactions"
          className="block font-medium hover:text-blue-500"
        >
          Transactions
        </Link>
      )}

      {user?.role === "admin" && (
        <Link
          to="/users"
          className="block font-medium hover:text-blue-500"
        >
          Users
        </Link>
      )}
    </div>
  );
}