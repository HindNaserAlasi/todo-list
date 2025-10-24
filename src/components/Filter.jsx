export default function Filter({ filter, setFilter }) {
  return (
    <div className="flex justify-center gap-4 mb-4">
      {["all", "active", "completed"].map((f) => {
        const isActive = filter === f; // تحديد الزر النشط
        return (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded transition
              ${isActive 
                ? "bg-primary text-white" // الزر النشط
                : "bg-gray-300 dark:bg-gray-700 text-lightText dark:text-darkText hover:bg-gray-400 dark:hover:bg-gray-600" // الزر الغير نشط
              }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        );
      })}
    </div>
  );
}
