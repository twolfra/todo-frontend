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
      .catch(() => {
        navigate("/"); // not logged in → back to start
      });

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
      console.error("Failed to add task:", err.response?.data || err.message);
      alert("Error adding task: " + (err.response?.data?.message || err.message));
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      navigate("/"); // back to start
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      {/* Header with username + logout */}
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
            <span>
              <input type="checkbox" checked={task.done} readOnly className="mr-2" />
              {task.title}
            </span>
            <span className="text-gray-500 text-sm">({task.owner})</span>
          </li>
        ))}
      </ul>

      {/* Example admin-only feature */}
      {roles.includes("ROLE_ADMIN") && (
        <div className="mt-6 p-4 bg-yellow-100 border rounded">
          <p className="font-bold">Admin section</p>
          <p className="text-sm">You can add admin-only controls here.</p>
        </div>
      )}
    </div>
  );
}
