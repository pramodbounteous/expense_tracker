import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import type { Transaction } from "@/data/mockData";

interface Props {
  transactions: Transaction[];
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function PieChartComponent({ transactions }: Props) {
  const grouped = transactions.reduce((acc: any, t) => {
    acc[t.tag] = (acc[t.tag] || 0) + t.amount;
    return acc;
  }, {});

  const data = Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key]
  }));

  return (
    <div className="w-full h-80 bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-4">Spending Split</h2>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={100} label>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}