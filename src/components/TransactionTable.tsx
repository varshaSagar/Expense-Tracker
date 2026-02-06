import { useState } from "react";
import type { Transaction } from "../types/transaction";

type Props = {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  onEdit: (tx: Transaction) => void;
};
export default function TransactionTable({
  transactions,
  onDelete,
  onEdit,
}: Props) {
  const [search, setSearch] = useState("");

  const [filterType, setFilterType] = useState<"All" | "Income" | "Expense">(
    "All",
  );

  const filteredTransactions = transactions
  .filter((tx) => {
    const matchesSearch = tx.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      filterType === "All" || tx.type === filterType;

    return matchesSearch && matchesType;
  })
  .sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });


  return (
    <div className="text-gray-900 dark:text-gray-100 rounded-2xl shadow-md p-6 mt-10">
      <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-full md:w-1/2"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as any)}
          className="border p-3 rounded-lg w-full md:w-1/4"
        >
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="text-gray-500">No matching transactions found.</p>
      ) : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 border-b">
              <th className="py-2">Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((tx) => (
              <tr key={tx.id} className="border-b last:border-none">
                <td className="py-3">{tx.category}</td>
                <td>{tx.type}</td>
                <td
                  className={`font-bold ${
                    tx.type === "Income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ₹{tx.amount}
                </td>
                <td className="text-gray-600">
                  {new Date(tx.date).toLocaleDateString()}
                </td>
                <td className="space-x-3">
                  <button
                    onClick={() => onEdit(tx)}
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(tx.id)}
                    className="text-red-500 font-semibold hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
