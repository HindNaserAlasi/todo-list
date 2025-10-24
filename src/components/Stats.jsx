export default function Stats({ todos }) {
  const completed = todos.filter((t) => t.completed).length;
  const remaining = todos.length - completed;

  return (
    <div className="text-center mt-4">
      <p>Total: {todos.length} | Completed: {completed} | Remaining: {remaining}</p>
    </div>
  );
}
