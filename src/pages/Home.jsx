import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import Filter from "../components/Filter";
import Stats from "../components/Stats";

export default function Home({ theme, toggleTheme }) {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([...todos, { id: uuidv4(), text, completed: false }]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed === true; // المقارنة الصحيحة
    if (filter === "active") return todo.completed === false;   // المقارنة الصحيحة
    return true; // all
  });

  return (
    <div className="min-h-screen bg-lightBg dark:bg-darkBg text-lightText dark:text-darkText transition-colors duration-500">
      <Header toggleTheme={toggleTheme} theme={theme} />
      <main className="max-w-xl mx-auto p-4">
        <TodoInput addTodo={addTodo} />
        <Filter filter={filter} setFilter={setFilter} />
        <TodoList
          todos={filteredTodos}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
        />
        <Stats todos={todos} />
      </main>
    </div>
  );
}
