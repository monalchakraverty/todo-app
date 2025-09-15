import { useState } from "react";

function TaskItem({ task, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const saveEdit = () => {
    editTask(task.id, { text: newText });
    setIsEditing(false);
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <li
      className={`p-3 rounded-lg border flex justify-between items-center 
      ${task.completed ? "line-through opacity-60" : ""} 
      ${isOverdue ? "border-red-500 text-red-500" : "border-gray-300 dark:border-gray-700"}
    `}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          className="w-5 h-5"
        />

        {isEditing ? (
          <input
            className="p-1 rounded border dark:bg-gray-800"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onBlur={saveEdit}
            autoFocus
          />
        ) : (
          <span>{task.text}</span>
        )}

        <span
          className={`px-2 py-1 text-xs rounded-full 
          ${task.priority === "High" ? "bg-red-100 text-red-700" : ""}
          ${task.priority === "Medium" ? "bg-yellow-100 text-yellow-700" : ""}
          ${task.priority === "Low" ? "bg-green-100 text-green-700" : ""}
        `}
        >
          {task.priority}
        </span>

        {task.dueDate && (
          <span className="text-xs text-gray-500">
            ⏳ {task.dueDate}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-2 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded"
        >
          ✏️
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="px-2 py-1 text-sm bg-red-500 text-white rounded"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}


export default TaskItem; 