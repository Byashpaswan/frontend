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

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    // const fetchProjects = async () => {
    //   try {
    //     const res = await axios.get(`${API_BASE_URL}/project`, {
    //       headers: { Authorization: `Bearer ${token}` },
    //       params: { page, search },
    //     });
    //     setProjects(res.data.projects);
    //     setTotalPages(res.data.totalPages);
    //   } catch (err: any) {
    //     if (err.response?.status === 401) {
    //       localStorage.removeItem("token");
    //       navigate("/login");
    //     } else {
    //       toast.error("Failed to load projects");
    //     }
    //   }
    // };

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
      
      {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div
            key={project._id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg cursor-pointer"
            onClick={() => navigate(`/project/${project._id}`)}
          >
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="text-gray-600 text-sm">{project.description}</p>
            <p className="text-gray-400 text-xs mt-2">
              Created: {new Date(project.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}

      </div> */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div
          key={project._id}
          className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl cursor-pointer border border-gray-200 transition"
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
      ))}

    </div>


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
