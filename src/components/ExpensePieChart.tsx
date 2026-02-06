import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { Transaction } from "../types/transaction";

type Props = {
  transactions: Transaction[];
};

export default function ExpensePieChart({ transactions }: Props) {
  // Only Expense transactions
  const expenseData = transactions.filter((t) => t.type === "Expense");

  // Group by category
  const grouped = expenseData.reduce((acc: any, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  // Convert into chart format
  const data = Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key],
  }));

  const colors = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"];

  return (
    <div className="text-gray-900 dark:text-gray-100 rounded-2xl shadow-md p-6 mt-10">
      <h2 className="text-xl font-bold mb-4">Expense Breakdown</h2>

      {data.length === 0 ? (
        <p className="text-gray-500">No expenses to display.</p>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label={({ name, percent }) =>
                `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
              }
            >
              {data.map((_, index) => (
                <Cell key={index} fill={colors[index % colors.length]} />
              ))}
            </Pie>

            {/* Tooltip on hover */}
            <Tooltip />

            {/* ✅ Legend added */}
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
