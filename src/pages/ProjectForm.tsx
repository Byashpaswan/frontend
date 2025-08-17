import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { API_BASE_URL } from "../config";

interface ProjectFormInputs {
  title: string;
  description: string;
}

const schema = yup.object().shape({
  title: yup.string().required("Project title is required"),
  description: yup.string().required("Description is required"),
});

export default function ProjectForm() {
  const { id } = useParams<{ id?: string }>(); // projectId when editing
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProjectFormInputs>({
    resolver: yupResolver(schema),
  });

  // If editing project → fetch existing details
  useEffect(() => {
    if (id && token) {
      const fetchProject = async () => {
        try {
          const res = await axios.get(`${API_BASE_URL}/project/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setValue("title", res.data.payload.title);
          setValue("description", res.data.payload.description);
        } catch {
          alert("Failed to load project");
        }
      };
      fetchProject();
    }
  }, [id, token, setValue]);

  const onSubmit = async (data: ProjectFormInputs) => {
    try {
      if (id) {
        // Update project
        await axios.put(`${API_BASE_URL}/project/${id}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Project updated successfully!");
      } else {
        // Create new project
        await axios.post(`${API_BASE_URL}/project/create`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Project created successfully!");
      }
      navigate("/dashboard");
    } catch {
      alert("Failed to save project");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {id ? "Edit Project" : "Add Project"}
        </h2>

        {/* Title */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Project Title</label>
          <input
            {...register("title")}
            type="text"
            className="w-full p-2 border rounded"
          />
          <p className="text-red-500 text-sm">{errors.title?.message}</p>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            {...register("description")}
            className="w-full p-2 border rounded"
            rows={4}
          />
          <p className="text-red-500 text-sm">{errors.description?.message}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {id ? "Update Project" : "Create Project"}
        </button>

        <p
          onClick={() => navigate("/dashboard")}
          className="mt-4 text-center text-blue-600 cursor-pointer"
        >
          ← Back to Dashboard
        </p>
      </form>
    </div>
  );
}
