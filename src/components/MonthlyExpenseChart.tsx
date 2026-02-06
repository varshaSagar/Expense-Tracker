import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Transaction } from "../types/transaction";

type Props = {
  transactions: Transaction[];
};

export default function MonthlyExpenseChart({ transactions }: Props) {
  // Only expenses
  const expenses = transactions.filter(
    (t) => t.type === "Expense"
  );

  // Group by month
  const grouped: Record<string, number> = {};

  expenses.forEach((tx) => {
    const month = new Date(tx.date).toLocaleString("default", {
      month: "short",
    });

    grouped[month] = (grouped[month] || 0) + tx.amount;
  });

  // Convert to chart data
  const data = Object.keys(grouped).map((month) => ({
    month,
    expense: grouped[month],
  }));

  return (
    <div className="text-gray-900 dark:text-gray-100 rounded-2xl shadow-md p-6 mt-10">
      <h2 className="text-xl font-bold mb-4">
        Monthly Expense Report
      </h2>

      {data.length === 0 ? (
        <p className="text-gray-500">
          No monthly expense data available.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="expense" fill="#dc2626" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
