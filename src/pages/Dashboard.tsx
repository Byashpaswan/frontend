import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import toast, { Toaster } from "react-hot-toast";

interface Project {
  status: string;
  _id: string;
  title: string;
  description: string;
  createdAt: string;
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }


    const fetchProjects = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/project`, {
      headers: { Authorization: `Bearer ${token}` },
      params: { page, search },
    });

    // ✅ Extract projects & pagination correctly
    const projects = res.data?.payload?.projects || [];
    const totalPages = res.data?.payload?.pagination?.totalPages || 1;

    setProjects(projects);
    setTotalPages(totalPages);
  } catch (err: any) {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      navigate("/login");
    } else {
      toast.error("Failed to load projects");
    }
  }
};



    fetchProjects();
  }, [page, search, token, navigate]);

  // ...existing code...
  // Delete project handler
  const handleDeleteProject = async () => {
    if (!projectToDelete) return;
    try {
      await axios.delete(`${API_BASE_URL}/project/${projectToDelete._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Project deleted successfully");
      setProjects((prev) => prev.filter((p) => p._id !== projectToDelete._id));
    } catch (err: any) {
      toast.error("Failed to delete project");
    }
    setShowDeleteModal(false);
    setProjectToDelete(null);
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <Toaster position="top-right" />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">My Projects</h2>
        <button
          onClick={() => navigate("/project/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Project
        </button>
      </div>

      {/* Search box */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 p-2 border rounded"
        />
      </div>

      {/* Project List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project._id}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl border border-gray-200 transition flex flex-col justify-between h-full"
          >
            <div
              className="cursor-pointer"
              onClick={() => navigate(`/project/${project._id}`)}
            >
              {/* Title + Status Badge */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                <span
                  className={`px-2 py-1 text-xs rounded-full font-medium
                    ${
                      project.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : project.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                >
                  {project.status}
                </span>
              </div>
              {/* Description */}
              <p className="text-gray-600 text-sm line-clamp-3">
                {project.description || "No description provided"}
              </p>
              {/* Footer - Created Date */}
              <div className="mt-4 flex justify-between items-center text-xs text-gray-400">
                <span>
                  Created: {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button
                className="text-red-500 hover:text-red-700 px-3 py-1 text-xs border border-red-200 rounded"
                onClick={() => {
                  setProjectToDelete(project);
                  setShowDeleteModal(true);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Are you sure you want to delete this project?</h3>
            <p className="mb-6 text-gray-600">This action cannot be undone.</p>
            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => {
                  setShowDeleteModal(false);
                  setProjectToDelete(null);
                }}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                onClick={handleDeleteProject}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1">
          {page} / {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
