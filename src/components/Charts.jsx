import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend,
  BarChart, Bar
} from "recharts";

function Charts({ transactions }) {

  // 🔹 Sort by date
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  // 🔹 Running Balance
  let balance = 0;
  const lineData = sorted.map(t => {
    balance += t.type === "income" ? t.amount : -t.amount;
    return {
      date: t.date,
      balance
    };
  });

  // 🔹 Pie Chart Data
  const categoryMap = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  }));

  // 🔹 Bar Chart (Income vs Expense)
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const barData = [
    { name: "Income", value: totalIncome },
    { name: "Expense", value: totalExpense }
  ];

  const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EF4444", "#06B6D4"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* EMPTY STATE */}
      {transactions.length === 0 ? (
        <div className="col-span-2 text-center text-gray-500 dark:text-gray-400">
          No data available for charts
        </div>
      ) : (
        <>
          {/* 🔵 Line Chart */}
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md dark:shadow-gray-800">
            <h3 className="font-semibold mb-4 text-gray-800 dark:text-gray-200">Balance Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <XAxis dataKey="date" stroke="#374151" style={{ fill: "#374151" }} />
                <YAxis stroke="#374151" style={{ fill: "#374151" }} />
                <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "none", color: "#F9FAFB" }} />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#4F46E5"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 🟠 Pie Chart */}
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md dark:shadow-gray-800">
            <h3 className="font-semibold mb-4 text-gray-800 dark:text-gray-200">Spending Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label={{ fill: "#F9FAFB" }}
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "none", color: "#F9FAFB" }} />
                <Legend
                  wrapperStyle={{ color: "#F9FAFB" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 🟢 Bar Chart (Income vs Expense) */}
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md dark:shadow-gray-800 md:col-span-2">
            <h3 className="font-semibold mb-4 text-gray-800 dark:text-gray-200">Income vs Expense</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#374151" style={{ fill: "#374151" }} />
                <YAxis stroke="#374151" style={{ fill: "#374151" }} />
                <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "none", color: "#F9FAFB" }} />
                <Bar dataKey="value" fill="#22C55E" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

export default Charts;