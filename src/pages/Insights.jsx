function Insights({ transactions }) {

  // 🔹 Empty State
  if (transactions.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-500 dark:text-gray-400">
        No insights available 🚫
      </div>
    );
  }

  // 🔹 Highest Spending Category
  const categoryMap = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const highestCategory = Object.keys(categoryMap).reduce(
    (a, b) => (categoryMap[a] > categoryMap[b] ? a : b),
    "-"
  );

  // 🔹 Total Expense
  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  // 🔹 Monthly Comparison
  const currentMonth = new Date().getMonth();

  const thisMonth = transactions.filter(
    t => new Date(t.date).getMonth() === currentMonth
  );

  const lastMonth = transactions.filter(
    t => new Date(t.date).getMonth() === currentMonth - 1
  );

  const thisMonthExpense = thisMonth
    .filter(t => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const lastMonthExpense = lastMonth
    .filter(t => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const comparisonMessage =
    thisMonthExpense > lastMonthExpense
      ? "You spent more than last month ⚠️"
      : "Your spending decreased 👍";

  // 🔹 General Insight Message
  const message =
    totalExpense > 3000
      ? "You are spending a lot this month!"
      : "Your spending is under control 👍";

  return (
    <div className="max-w-7xl mx-auto">

      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Insights</h2>

      <div className="grid md:grid-cols-4 gap-4">

        {/* 🔹 Highest Category */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow transition-colors">
          <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
            Highest Spending Category
          </h3>
          <p className="text-lg font-bold text-red-500 dark:text-red-400">
            {highestCategory}
          </p>
        </div>

        {/* 🔹 Total Expense */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow transition-colors">
          <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Total Expenses</h3>
          <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ₹{totalExpense}
          </p>
        </div>

        {/* 🔹 Monthly Comparison */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow transition-colors">
          <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
            Monthly Comparison
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {comparisonMessage}
          </p>
        </div>

        {/* 🔹 Insight */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow transition-colors">
          <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Insight</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {message}
          </p>
        </div>

      </div>

    </div>
  );
}

export default Insights;