// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { API_BASE_URL } from "../config";

// interface Project {
//   _id: string;
//   title: string;
//   description: string;
//   status: string;
//   user: string;
//   createdAt: string;
//   updatedAt: string;
// }

// interface Task {
//   _id: string;
//   title: string;
//   description: string;
//   status: "pending" | "in-progress" | "done";
//   createdAt: string;
// }

// export default function ProjectDetails() {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const [project, setProject] = useState<Project | null>(null);

//   useEffect(() => {
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     const fetchProject = async () => {
//       try {
//         const res = await axios.get(`${API_BASE_URL}/project/${id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setProject(res.data.payload);
//       } catch (err: any) {
//         toast.error("Failed to load project");
//       }
//     };

//     fetchProject();
//   }, [id, token, navigate]);

//   if (!project) {
//     return <div className="p-6">Loading...</div>;
//   }

//   return (
//     <div className="p-6 min-h-screen bg-gray-100">
//       <button
//         onClick={() => navigate("/dashboard")}
//         className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
//       >
//         ← Back
//       </button>

//       <div className="bg-white p-6 rounded-xl shadow-lg">
//         <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
//         <p className="text-gray-600 mb-4">{project.description}</p>
//         <p className="text-sm text-gray-500">
//           Status:{" "}
//           <span
//             className={`px-2 py-1 rounded-full text-xs ${
//               project.status === "active"
//                 ? "bg-green-100 text-green-700"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {project.status}
//           </span>
//         </p>
//         <p className="text-xs text-gray-400 mt-2">
//           Created: {new Date(project.createdAt).toLocaleDateString()}
//         </p>
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { API_BASE_URL } from "../config";

// interface Project {
//   _id: string;
//   title: string;
//   description: string;
//   status: string;
//   user: string;
//   createdAt: string;
//   updatedAt: string;
// }

// interface Task {
//   _id: string;
//   title: string;
//   description: string;
//   status: "pending" | "in-progress" | "done";
//   createdAt: string;
// }

// export default function ProjectDetails() {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const [project, setProject] = useState<Project | null>(null);
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [newTask, setNewTask] = useState("");

//   // fetch project + tasks
//   useEffect(() => {
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     const fetchProject = async () => {
//       try {
//         const res = await axios.get(`${API_BASE_URL}/project/${id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setProject(res.data.payload);
//       } catch (err: any) {
//         toast.error("Failed to load project");
//       }
//     };

//     const fetchTasks = async () => {
//       try {
//         const res = await axios.get(`${API_BASE_URL}/project/${id}/tasks`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setTasks(res.data.tasks || []);
//       } catch {
//         toast.error("Failed to load tasks");
//       }
//     };

//     fetchProject();
//     fetchTasks();
//   }, [id, token, navigate]);

//   const handleAddTask = async () => {
//     if (!newTask.trim()) return toast.error("Task title required");

//     try {
//       const res = await axios.post(
//         `${API_BASE_URL}/project/${id}/tasks`,
//         { title: newTask },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setTasks([res.data.payload, ...tasks]);
//       setNewTask("");
//       toast.success("Task added");
//     } catch {
//       toast.error("Could not add task");
//     }
//   };

//   const handleDeleteTask = async (taskId: string) => {
//     try {
//       await axios.delete(`${API_BASE_URL}/tasks/${taskId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setTasks(tasks.filter((t) => t._id !== taskId));
//       toast.success("Task deleted");
//     } catch {
//       toast.error("Could not delete task");
//     }
//   };

//   const handleUpdateStatus = async (taskId: string, status: Task["status"]) => {
//     try {
//       const res = await axios.put(
//         `${API_BASE_URL}/tasks/${taskId}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setTasks(tasks.map((t) => (t._id === taskId ? res.data.payload : t)));
//       toast.success("Task updated");
//     } catch {
//       toast.error("Could not update task");
//     }
//   };

//   if (!project) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="p-6 min-h-screen bg-gray-100">
//       <button
//         onClick={() => navigate("/dashboard")}
//         className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
//       >
//         ← Back
//       </button>

//       {/* Project card */}
//       <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
//         <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
//         <p className="text-gray-600 mb-4">{project.description}</p>
//         <p className="text-sm text-gray-500">
//           Status:{" "}
//           <span
//             className={`px-2 py-1 rounded-full text-xs ${
//               project.status === "active"
//                 ? "bg-green-100 text-green-700"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {project.status}
//           </span>
//         </p>
//         <p className="text-xs text-gray-400 mt-2">
//           Created: {new Date(project.createdAt).toLocaleDateString()}
//         </p>
//       </div>

//       {/* Task section */}
//       <div className="bg-white p-6 rounded-xl shadow-lg">
//         <h3 className="text-xl font-semibold mb-4">Tasks</h3>

//         {/* Add task */}
//         <div className="flex mb-4">
//           <input
//             type="text"
//             value={newTask}
//             onChange={(e) => setNewTask(e.target.value)}
//             placeholder="Enter new task..."
//             className="flex-1 px-3 py-2 border rounded-l-lg focus:outline-none"
//           />
//           <button
//             onClick={handleAddTask}
//             className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600"
//           >
//             Add
//           </button>
//         </div>

//         {/* Task list */}
//         {tasks.length === 0 ? (
//           <p className="text-gray-500">No tasks yet</p>
//         ) : (
//           <ul className="space-y-3">
//             {tasks.map((task) => (
//               <li
//                 key={task._id}
//                 className="flex justify-between items-center p-3 border rounded-lg"
//               >
//                 <div>
//                   <p className="font-medium">{task.title}</p>
//                   <span
//                     className={`inline-block mt-1 px-2 py-1 rounded-full text-xs ${
//                       task.status === "done"
//                         ? "bg-green-100 text-green-700"
//                         : task.status === "in-progress"
//                         ? "bg-yellow-100 text-yellow-700"
//                         : "bg-gray-200 text-gray-700"
//                     }`}
//                   >
//                     {task.status}
//                   </span>
//                 </div>
//                 <div className="flex space-x-2">
//                   <select
//                     value={task.status}
//                     onChange={(e) =>
//                       handleUpdateStatus(task._id, e.target.value as Task["status"])
//                     }
//                     className="border rounded px-2 py-1 text-sm"
//                   >
//                     <option value="pending">Pending</option>
//                     <option value="in-progress">In Progress</option>
//                     <option value="done">Done</option>
//                   </select>
//                   <button
//                     onClick={() => handleDeleteTask(task._id)}
//                     className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../config";

interface Project {
  _id: string;
  title: string;
  description: string;
  status: string;
  user: string;
  createdAt: string;
  updatedAt: string;
}

interface Task {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "done" | "todo";
  createdAt: string;
}

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<string>("all");

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProject = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/project/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProject(res.data.payload);

        // Fetch tasks separately
        const taskRes = await axios.get(`${API_BASE_URL}/project/${id}/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(taskRes.data.tasks);
      } catch (err: any) {
        toast.error("Failed to load project");
      }
    };

    fetchProject();
  }, [id, token, navigate]);

  // Add Task
  const handleAddTask = async () => {
    try {
      const res = await axios.post(
        `${API_BASE_URL}/project/${id}/tasks`,
        taskForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Task created successfully");
      setTasks((prev) => [...prev, res.data.task]); // FIXED ✅
      setShowAddModal(false);
      setTaskForm({ title: "", description: "", status: "pending" });
    } catch (err: any) {
      toast.error("Failed to create task");
    }
  };

  // Edit Task
  const handleEditTask = async () => {
    if (!editingTask?._id) return;
    try {
      const res = await axios.put(
        `${API_BASE_URL}/task/${editingTask._id}`,
        taskForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Task updated successfully");
      setTasks((prev) =>
        prev.map((t) => (t._id === editingTask._id ? res.data.task : t))
      );
      setShowEditModal(false);
      setEditingTask(null);
    } catch (err: any) {
      toast.error("Failed to update task");
    }
  };

  // Delete Task
  const handleDeleteTask = async (taskId: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/task/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Task deleted");
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    } catch (err: any) {
      toast.error("Failed to delete task");
    }
  };

  // Open edit modal with task prefilled
  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setTaskForm({
      title: task.title,
      description: task.description,
      status: task.status,
    });
    setShowEditModal(true);
  };

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  if (!project) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <button
        onClick={() => navigate("/dashboard")}
        className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
      >
        ← Back
      </button>

      {/* Project Info */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
        <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
        <p className="text-gray-600 mb-4">{project.description}</p>
        <p className="text-sm text-gray-500">
          Status:{" "}
          <span
            className={`px-2 py-1 rounded-full text-xs ${
              project.status === "active"
                ? "bg-green-100 text-green-700"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {project.status}
          </span>
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Created: {new Date(project.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Task Controls */}
      <div className="flex justify-between items-center mb-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="all">All</option>
          <option value="todo">Todo</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          + Add Task
        </button>
      </div>

      {/* Task List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg"
          >
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-gray-600 text-sm">{task.description}</p>
            <p className="text-xs mt-2">
              Status:{" "}
              <span
                className={`px-2 py-1 rounded-full text-xs ${
                  task.status === "done"
                    ? "bg-green-100 text-green-700"
                    : task.status === "in-progress"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {task.status}
              </span>
            </p>
            <p className="text-gray-400 text-xs">
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => openEditModal(task)}
                className="px-3 py-1 text-sm bg-yellow-400 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteTask(task._id)}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Add Task</h2>
            <input
              type="text"
              placeholder="Title"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              className="w-full border p-2 rounded mb-2"
            />
            <textarea
              placeholder="Description"
              value={taskForm.description}
              onChange={(e) =>
                setTaskForm({ ...taskForm, description: e.target.value })
              }
              className="w-full border p-2 rounded mb-2"
            />
            <select
              value={taskForm.status}
              onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
              className="w-full border p-2 rounded mb-4"
            >
              <option value="todo">Todo</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Task Modal */}
      {showEditModal && editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit Task</h2>
            <input
              type="text"
              placeholder="Title"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              className="w-full border p-2 rounded mb-2"
            />
            <textarea
              placeholder="Description"
              value={taskForm.description}
              onChange={(e) =>
                setTaskForm({ ...taskForm, description: e.target.value })
              }
              className="w-full border p-2 rounded mb-2"
            />
            <select
              value={taskForm.status}
              onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
              className="w-full border p-2 rounded mb-4"
            >
              <option value="todo">Todo</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleEditTask}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
