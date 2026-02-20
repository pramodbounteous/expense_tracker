import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { deleteUser } from "@/features/auth/authSlice";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";

export default function Users() {
  const users = useSelector((state: RootState) => state.auth.users);
  const dispatch = useDispatch();

  const filteredUsers = users.filter((u) => u.role === "user");

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">Users Management</h2>

          <div className="bg-white p-4 rounded shadow">
            <table className="w-full text-left">
              <thead className="border-b">
                <tr>
                  <th className="py-2">Name</th>
                  <th>Username</th>
                  <th>Total Transactions</th>
                  <th>Total Spent</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((u) => {
                  const totalSpent = u.transactions.reduce(
                    (sum, t) => sum + t.amount,
                    0
                  );

                  return (
                    <tr key={u.id} className="border-b hover:bg-gray-50">
                      <td className="py-2">{u.name}</td>
                      <td>{u.username}</td>
                      <td>{u.transactions.length}</td>
                      <td>${totalSpent}</td>
                      <td>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => dispatch(deleteUser(u.id))}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}