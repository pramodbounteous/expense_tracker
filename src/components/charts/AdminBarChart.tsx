import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import type { User } from "@/data/mockData";

interface Props {
  users: User[];
}

export default function AdminBarChart({ users }: Props) {
  const data = users
    .filter((u) => u.role === "user")
    .map((u) => ({
      name: u.name,
      total: u.transactions.reduce((sum, t) => sum + t.amount, 0)
    }));

  return (
    <div className="w-full h-80 bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-4">User Total Expenses</h2>

      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}