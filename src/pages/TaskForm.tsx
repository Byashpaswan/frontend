import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { API_BASE_URL } from "../config";
import toast from "react-hot-toast";

interface TaskFormInputs {
  title: string;
  status: "pending" | "in-progress" | "done";
}

const schema = yup.object().shape({
  title: yup.string().required("Task title is required"),
  status: yup.string().oneOf(["pending", "in-progress", "done"]).required(),
});

export default function TaskForm() {
  const { id: projectId, taskId } = useParams<{ id: string; taskId?: string }>();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<TaskFormInputs>({
    resolver: yupResolver(schema),
  });

  // If editing a task → fetch data
  useEffect(() => {
    if (taskId && token) {
      const fetchTask = async () => {
        try {
          const res = await axios.get(`${API_BASE_URL}/projects/${projectId}/tasks/${taskId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setValue("title", res.data.title);
          setValue("status", res.data.status);
        } catch {
          toast.error("Failed to load task");
        }
      };
      fetchTask();
    }
  }, [taskId, projectId, token, setValue]);

  const onSubmit = async (data: TaskFormInputs) => {
    try {
      if (taskId) {
        // Update existing task
        await axios.put(`${API_BASE_URL}/projects/${projectId}/tasks/${taskId}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Task updated successfully!");
      } else {
        // Create new task
        await axios.post(`${API_BASE_URL}/projects/${projectId}/tasks`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Task created successfully!");
      }
      navigate(`/projects/${projectId}`);
    } catch {
      toast.error("Failed to save task");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {taskId ? "Edit Task" : "Add Task"}
        </h2>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Title</label>
          <input
            {...register("title")}
            type="text"
            className="w-full p-2 border rounded"
          />
          <p className="text-red-500 text-sm">{errors.title?.message}</p>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Status</label>
          <select {...register("status")} className="w-full p-2 border rounded">
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <p className="text-red-500 text-sm">{errors.status?.message}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {taskId ? "Update Task" : "Create Task"}
        </button>

        <p
          onClick={() => navigate(`/projects/${projectId}`)}
          className="mt-4 text-center text-blue-600 cursor-pointer"
        >
          ← Back to Project
        </p>
      </form>
    </div>
  );
}
