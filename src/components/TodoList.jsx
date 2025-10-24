import { motion, AnimatePresence } from "framer-motion";

export default function TodoList({ todos, toggleComplete, deleteTodo }) {
  return (
    <div className="space-y-2">
      <AnimatePresence>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex justify-between items-center p-3 rounded-lg bg-lightCard dark:bg-darkCard shadow-sm"
            >
              <span
                onClick={() => toggleComplete(todo.id)}
                className={`cursor-pointer transition ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "hover:scale-[1.02] hover:text-primary"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                ✕
              </button>
            </motion.div>
          ))
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 dark:text-gray-400"
          >
            No tasks yet 😴
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
