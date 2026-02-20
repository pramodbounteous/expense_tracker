import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import AdminBarChart from "@/components/charts/AdminBarChart";
import AdminPieChart from "@/components/charts/AdminPieChart";

export default function AdminHome() {
  const users = useSelector((state: RootState) => state.auth.users);
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) return null;

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6 space-y-6">
          <h2 className="text-2xl font-bold">
            Welcome {user.name}
          </h2>

          <div className="grid grid-cols-2 gap-6">
            <AdminBarChart users={users} />
            <AdminPieChart users={users} />
          </div>
        </div>
      </div>
    </div>
  );
}