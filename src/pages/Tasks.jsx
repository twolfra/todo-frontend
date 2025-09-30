import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [username, setUsername] = useState(null);
  const [roles, setRoles] = useState([]);
  const navigate = useNavigate();

  // Fetch current user + tasks
  useEffect(() => {
    api.get("/auth/me")
      .then(res => {
        setUsername(res.data.username);
        setRoles(res.data.roles || []);
      })
      .catch(() => navigate("/"));

    api.get("/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.error("Failed to fetch tasks:", err));
  }, [navigate]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    try {
      const res = await api.post("/tasks", { title: newTask, done: false });
      setTasks([...tasks, res.data]);
      setNewTask("");
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err.response?.data || err.message);
      alert("You are not allowed to delete this task.");
    }
  };

  const toggleTask = async (id, currentDone) => {
    try {
      const res = await api.patch(`/tasks/${id}/done`, { done: !currentDone });
      setTasks(tasks.map(t => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Failed to update task:", err.response?.data || err.message);
      alert("You are not allowed to update this task.");
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      navigate("/");
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <div className="flex items-center gap-4">
          {username && <span className="text-gray-600">Hi, {username}</span>}
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Add task form */}
      <form onSubmit={addTask} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="New task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      {/* Task list */}
      <ul className="space-y-2">
        {tasks.map(task => (
          <li
            key={task.id}
            className="p-3 bg-white rounded shadow flex justify-between items-center"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id, task.done)}
                className="mr-2"
              />
              <span className={task.done ? "line-through text-gray-400" : ""}>
                {task.title}
              </span>
              <span className="text-gray-500 text-sm">({task.username})</span>
            </div>

            {(roles.includes("ROLE_ADMIN") || task.username === username) && (
              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
