import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

export default function Transactions() {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) return null;

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">All Transactions</h2>

          <div className="bg-white p-4 rounded shadow">
            <table className="w-full text-left">
              <thead className="border-b">
                <tr>
                  <th className="py-2">Date</th>
                  <th>Amount</th>
                  <th>Tag</th>
                  <th>Type</th>
                  <th>Description</th>
                </tr>
              </thead>

              <tbody>
                {user.transactions.map((t) => (
                  <tr key={t.id} className="border-b hover:bg-gray-50">
                    <td className="py-2">{t.date}</td>
                    <td>${t.amount}</td>
                    <td>{t.tag}</td>
                    <td>{t.type}</td>
                    <td>{t.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}