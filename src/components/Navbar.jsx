import { Link } from "react-router-dom";

function Navbar({ role, setRole, darkMode, setDarkMode }) {
  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white px-6 py-4 flex justify-between items-center shadow-md dark:shadow-gray-800 transition-colors duration-300">

      {/* Logo */}
      <h1 className="text-xl font-bold">Finance Dashboard</h1>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Links */}
        <div className="space-x-4">
          <Link
            to="/"
            className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300"
          >
            Dashboard
          </Link>
          <Link
            to="/transactions"
            className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300"
          >
            Transactions
          </Link>
          <Link
            to="/insights"
            className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300"
          >
            Insights
          </Link>
        </div>

        {/* Role Switch */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="px-2 py-1 rounded border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white transition-colors duration-300"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-200 dark:bg-gray-700 dark:text-white px-3 py-1 rounded transition-colors duration-300 hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          {darkMode ? "Light" : "Dark"}
        </button>

      </div>
    </div>
  );
}

export default Navbar;