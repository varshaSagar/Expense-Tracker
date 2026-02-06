type SummaryCardProps = {
  title: string;
  amount: string;
};

export default function SummaryCard({ title, amount }: SummaryCardProps) {
  return (
    <div
      className="
        bg-white dark:bg-gray-800/70
        backdrop-blur-sm
        shadow-md
        rounded-2xl
        p-6
        w-full
      "
    >
      <h3 className="text-sm text-gray-500 dark:text-gray-400">
        {title}
      </h3>

      <p className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">
        {amount}
      </p>
    </div>
  );
}
