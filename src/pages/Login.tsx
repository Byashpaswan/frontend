import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import toast from "react-hot-toast";
import { useEffect } from "react";

interface LoginFormInputs {
  email: string;
  password: string;
}

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "At least 6 characters").required("Password is required"),
});

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);
  
  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/user/login`, data);
      localStorage.setItem("token", res.data.token); // store JWT
      navigate("/dashboard");
        // window.location.href = "/dashboard";
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed");
      console.error("Login failed:", err.response?.data || err.message);

    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input {...register("email")} type="email" className="w-full p-2 border rounded" />
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Password</label>
          <input {...register("password")} type="password" className="w-full p-2 border rounded" />
          <p className="text-red-500 text-sm">{errors.password?.message}</p>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Login
        </button>

        <p className="mt-4 text-center text-sm">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")} className="text-blue-600 cursor-pointer">
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
