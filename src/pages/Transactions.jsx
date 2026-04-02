import { useState } from "react";
import TransactionTable from "../components/TransactionTable";

function Transactions({ role, transactions, setTransactions }) {

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sort, setSort] = useState("date");

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "income"
  });

  const [editingId, setEditingId] = useState(null);

  // 🔹 Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Add / Update Transaction
  const handleSubmit = () => {
    if (!form.date || !form.amount || !form.category) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: editingId || Date.now(),
      date: form.date,
      amount: Number(form.amount),
      category: form.category,
      type: form.type
    };

    if (editingId) {
      setTransactions(transactions.map(t =>
        t.id === editingId ? newTransaction : t
      ));
      setEditingId(null);
    } else {
      setTransactions([...transactions, newTransaction]);
    }

    setForm({ date: "", amount: "", category: "", type: "income" });
  };

  // 🔹 Delete
  const handleDelete = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // 🔹 Edit
  const handleEdit = (t) => {
    setForm(t);
    setEditingId(t.id);
  };

  // 🔹 Filter + Search
  let filteredData = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase()) &&
    (typeFilter === "all" || t.type === typeFilter)
  );

  // 🔹 Sort
  filteredData.sort((a, b) => {
    if (sort === "amount") return b.amount - a.amount;
    return new Date(b.date) - new Date(a.date);
  });

  return (
    <div className="max-w-7xl mx-auto">

      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Transactions</h2>

      {/* 🔹 Controls */}
      <div className="flex flex-wrap gap-4 mb-4">

        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400"
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>

      </div>

      {/* 🔹 Admin Form */}
      {role === "admin" && (
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow mb-6 flex flex-wrap gap-3 transition-colors">

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
          />

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="border p-2 rounded dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <button
            onClick={handleSubmit}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
          >
            {editingId ? "Update" : "Add"}
          </button>

        </div>
      )}

      {/* 🔹 Table */}
      <TransactionTable
        data={filteredData}
        role={role}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

    </div>
  );
}

export default Transactions;