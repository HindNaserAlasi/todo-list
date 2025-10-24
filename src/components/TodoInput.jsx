import { useState } from "react";
import { motion } from "framer-motion";

export default function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    addTodo(text);
    setText("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      animate={shake ? { x: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.3 }}
      className="flex gap-2 mb-4"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 p-2 border rounded focus:outline-none focus:ring focus:ring-primary
                   bg-lightCard dark:bg-darkCard text-lightText dark:text-darkText
                   placeholder-gray-500 dark:placeholder-gray-300 transition-colors duration-300"
      />
      <button
        className="px-4 py-2 bg-primary text-white rounded hover:bg-indigo-700 active:scale-95 transition"
      >
        Add
      </button>
    </motion.form>
  );
}
