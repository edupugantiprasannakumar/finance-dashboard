function TransactionTable({ data, role, onDelete, onEdit }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full mt-4 border rounded-xl overflow-hidden">

        {/* 🔹 Header */}
        <thead className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
          <tr>
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Type</th>
            {role === "admin" && <th className="p-3 text-left">Actions</th>}
          </tr>
        </thead>

        {/* 🔹 Body */}
        <tbody className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">

          {data.length === 0 ? (
            <tr>
              <td
                colSpan={role === "admin" ? 5 : 4}
                className="text-center p-6 text-gray-500 dark:text-gray-400"
              >
                No transactions found 🚫
              </td>
            </tr>
          ) : (
            data.map((t) => (
              <tr
                key={t.id}
                className="border-t hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                <td className="p-3">{t.date}</td>

                <td className="p-3 font-semibold">₹{t.amount}</td>

                <td className="p-3">{t.category}</td>

                {/* 🔹 Type Badge */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      t.type === "income"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                {/* 🔹 Actions */}
                {role === "admin" && (
                  <td className="p-3 flex gap-2">
                    {/* Edit */}
                    <button
                      onClick={() => onEdit(t)}
                      className="bg-blue-500 dark:bg-blue-700 text-white px-2 py-1 rounded hover:bg-blue-600 dark:hover:bg-blue-600 transition"
                    >
                      Edit
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => onDelete(t.id)}
                      className="bg-red-500 dark:bg-red-700 text-white px-2 py-1 rounded hover:bg-red-600 dark:hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}

        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;