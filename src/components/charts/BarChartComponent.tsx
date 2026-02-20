import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import type { Transaction } from "@/data/mockData";

interface Props {
  transactions: Transaction[];
}

export default function BarChartComponent({ transactions }: Props) {
  const data = transactions.map((t) => ({
    date: t.date,
    amount: t.amount
  }));

  return (
    <div className="w-full h-80 bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-4">Expense vs Date</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="amount" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}