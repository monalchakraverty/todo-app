import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTask = (id, updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTask } : t))
    );
  };

  const filteredTasks = tasks
    .filter((t) =>
      t.text.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "priority") {
        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      if (sort === "dueDate") {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return 0;
    });

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="absolute top-4 right-4">
        <DarkModeToggle />
      </div>
      <div className="flex-grow flex flex-col items-center justify-center w-full max-w-lg mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-center">To-Do App</h1>
        <TaskForm addTask={addTask} />
        <div className="flex gap-3 mt-4">
          <input
            type="text"
            placeholder="Search tasks..."
            className="flex-1 p-2 rounded-lg border dark:bg-gray-800"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="p-2 rounded-lg border dark:bg-gray-800"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="priority">Sort by Priority</option>
            <option value="dueDate">Sort by Due Date</option>
          </select>
        </div>
        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
        />
      </div>
      <footer className="w-full py-4 text-center text-sm bg-gray-200 dark:bg-gray-800 mt-auto">
        &copy; Monal Chakraverty
      </footer>
    </div>
  );
}

export default App;
