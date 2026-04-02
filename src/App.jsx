import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

import Navbar from "./components/Navbar";
import { transactions as initialData } from "./data/mockData";

function App() {
  // 🔹 State
  const [role, setRole] = useState("viewer"); // viewer or admin
  const [transactions, setTransactions] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // 🔹 Load transactions from localStorage or fallback to initialData
  useEffect(() => {
    const savedData = localStorage.getItem("transactions");
    if (savedData) {
      setTransactions(JSON.parse(savedData));
    } else {
      setTransactions(initialData);
    }
  }, []);

  // 🔹 Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className={darkMode ? "dark" : ""}>
      {/* 🔹 Navbar */}
      <Navbar
        role={role}
        setRole={setRole}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* 🔹 Main Content */}
      <div className="min-h-screen bg-gray-100 dark:bg-gray-800 dark:text-white p-4">
        <Routes>
          {/* Dashboard */}
          <Route
            path="/"
            element={<Dashboard transactions={transactions} />}
          />

          {/* Transactions */}
          <Route
            path="/transactions"
            element={
              <Transactions
                role={role}
                transactions={transactions}
                setTransactions={setTransactions}
              />
            }
          />

          {/* Insights */}
          <Route
            path="/insights"
            element={<Insights transactions={transactions} />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;