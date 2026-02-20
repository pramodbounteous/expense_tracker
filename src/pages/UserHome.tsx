import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import BarChartComponent from "@/components/charts/BarChartComponent";
import PieChartComponent from "@/components/charts/PieChartComponent";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function UserHome() {
  const user = useSelector((state: RootState) => state.auth.user);
  const navigate = useNavigate();

  if (!user) return null;

  const recentTransactions = user.transactions.slice(-3);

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
            <BarChartComponent transactions={user.transactions} />
            <PieChartComponent transactions={user.transactions} />
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-4">
              Recent Transactions
            </h3>

            <table className="w-full text-left">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Tag</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((t) => (
                  <tr key={t.id} className="border-t">
                    <td>{t.date}</td>
                    <td>${t.amount}</td>
                    <td>{t.tag}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Button
              className="mt-4"
              onClick={() => navigate("/transactions")}
            >
              See All Transactions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}