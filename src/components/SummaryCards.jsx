function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

      {/* Total Balance */}
      <div className="bg-green-100 dark:bg-green-900 p-4 rounded shadow-md dark:shadow-gray-800">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200">Total Balance</h3>
        <p className="text-xl text-gray-900 dark:text-white">₹{balance}</p>
      </div>

      {/* Income */}
      <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded shadow-md dark:shadow-gray-800">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200">Income</h3>
        <p className="text-xl text-gray-900 dark:text-white">₹{income}</p>
      </div>

      {/* Expenses */}
      <div className="bg-red-100 dark:bg-red-900 p-4 rounded shadow-md dark:shadow-gray-800">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200">Expenses</h3>
        <p className="text-xl text-gray-900 dark:text-white">₹{expenses}</p>
      </div>

    </div>
  );
}

export default SummaryCards;