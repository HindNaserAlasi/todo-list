export default function Header({ toggleTheme, theme }) {
  return (
    <header className="flex justify-between items-center py-6 px-4 bg-lightCard dark:bg-darkCard transition-colors duration-500">
      <h1 className="text-3xl font-bold text-lightText dark:text-darkText">
        To-Do List
      </h1>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition"
      >
        {theme === "light" ? "Dark" : "Light"}
      </button>
    </header>
  );
}
