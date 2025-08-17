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

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [project, setProject] = useState<Project | null>(null);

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
      } catch (err: any) {
        toast.error("Failed to load project");
      }
    };

    fetchProject();
  }, [id, token, navigate]);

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

      <div className="bg-white p-6 rounded-xl shadow-lg">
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
    </div>
  );
}
