import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";

type Props = {
  onAdd: (tx: Transaction) => void;
  onUpdate: (tx: Transaction) => void;
  editingTransaction: Transaction | null;
  onCancelEdit: () => void;
};

export default function AddTransactionForm({
  onAdd,
  onUpdate,
  editingTransaction,
  onCancelEdit,
}: Props) {
  const [amount, setAmount] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Expense");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editingTransaction) {
      setAmount(editingTransaction.amount);
      setCategory(editingTransaction.category);
      setType(editingTransaction.type);
      setDate(editingTransaction.date);
    }
  }, [editingTransaction]);

  const resetForm = () => {
    setAmount("");
    setCategory("");
    setType("Expense");
    setDate("");
  };

  const handleSubmit = () => {
    if (!amount || !category || !date) {
      alert("Please fill all fields");
      return;
    }

    if (editingTransaction) {
      onUpdate({
        ...editingTransaction,
        amount: Number(amount),
        category,
        type,
        date,
      });
    } else {
      onAdd({
        id: Date.now(),
        amount: Number(amount),
        category,
        type,
        date,
      });
    }

    resetForm();
  };

  return (
    <div className="bg-white dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-md p-6 mt-8">
      <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
        {editingTransaction ? "Edit transaction" : "Add transaction"}
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-3 max-w-xl"
      >
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="
            w-full px-4 py-2.5 rounded-lg
            bg-white dark:bg-gray-900
            border border-gray-300 dark:border-gray-700
            text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        />

        <input
          type="text"
          placeholder="Category (Food, Salary...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            w-full px-4 py-2.5 rounded-lg
            bg-white dark:bg-gray-900
            border border-gray-300 dark:border-gray-700
            text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as "Income" | "Expense")}
          className="
            w-full px-4 py-2.5 rounded-lg
            bg-white dark:bg-gray-900
            border border-gray-300 dark:border-gray-700
            text-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        >
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="
    w-full
    px-3 py-2
    rounded-lg
    border
    bg-white text-gray-900
    dark:bg-gray-900 dark:text-gray-100
    dark:border-gray-700
    focus:outline-none focus:ring-2 focus:ring-blue-500
  "
        />

        <div className="flex justify-end gap-4 pt-2">
          {editingTransaction && (
            <button
              type="button"
              onClick={() => {
                resetForm();
                onCancelEdit();
              }}
              className="text-sm text-gray-500 hover:underline"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            className="
              px-6 py-2 rounded-lg
              bg-blue-600 hover:bg-blue-700
              text-white text-sm font-semibold
              transition
            "
          >
            {editingTransaction ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
