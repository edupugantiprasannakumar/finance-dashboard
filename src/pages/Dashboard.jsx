import SummaryCards from "../components/SummaryCards";
import Charts from "../components/Charts";

function Dashboard({ transactions }) {
  const today = new Date().toLocaleDateString();

  // 🔹 Prepare expense categories map
  const categoryMap = {};
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      totalExpense += t.amount;
    } else if (t.type === "income") {
      totalIncome += t.amount;
    }
  });

  // 🔹 Determine top expense category (handles tie)
  let topCategory = "-";
  let maxAmount = 0;

  Object.entries(categoryMap).forEach(([category, amount]) => {
    if (amount > maxAmount) {
      maxAmount = amount;
      topCategory = category;
    } else if (amount === maxAmount) {
      topCategory += ` & ${category}`; // handles ties
    }
  });

  // 🔹 Sort transactions by date descending for charts/summary
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="max-w-7xl mx-auto">

      {/* 🔹 Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-300">Welcome back 👋</p>
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 md:mt-0">{today}</div>
      </div>

      {/* 🔹 Empty State */}
      {transactions.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow text-center">
          <p className="text-gray-500 dark:text-gray-400 text-lg">No transactions available 🚫</p>
          <p className="text-sm text-gray-400 mt-2">Add transactions to view dashboard insights</p>
        </div>
      ) : (
        <>
          {/* 🔹 Summary Cards */}
          <div className="mb-6">
            <SummaryCards transactions={sortedTransactions} totalIncome={totalIncome} totalExpense={totalExpense} />
          </div>

          {/* 🔹 Quick Insight */}
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow mb-6">
            <h3 className="font-semibold mb-2">Quick Insight</h3>
            <p className="text-gray-600 dark:text-gray-300">
              {topCategory !== "-"
                ? `You are spending most on ${topCategory} (${maxAmount} ₹)`
                : "No expense data available"}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Total Income: ₹{totalIncome} | Total Expenses: ₹{totalExpense}
            </p>
          </div>

          {/* 🔹 Charts */}
          <Charts transactions={sortedTransactions} />
        </>
      )}

    </div>
  );
}

export default Dashboard;