/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "@/lib/api";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";


const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter()
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginFormData>({
      resolver: zodResolver(schema),
    });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await loginUser(data);
      console.log(res)
      Cookies.set("authtoken", res.token);
      Cookies.set("role", res.role);
      if (res.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
      
      alert("Login successful!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 lg:min-w-[400px]  max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Login to Your Account</h2>

      <div>
        <label htmlFor="email" className="block mb-1 font-medium text-gray-700">Email</label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={`w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="you@example.com"
        />
        {errors.email && <p className="text-red-500 mt-1 text-sm">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block mb-1 font-medium text-gray-700">Password</label>
        <input
          id="password"
          type="password"
          {...register("password")}
          className={`w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Your password"
        />
        {errors.password && <p className="text-red-500 mt-1 text-sm">{errors.password.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded shadow transition disabled:opacity-50"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>

      <p className="text-center text-gray-600 mt-4">
        Don&apos;t have an account?{" "}
        <a href="/register" className="text-indigo-600 hover:underline font-medium">
          Register now
        </a>
      </p>
    </form>
  );
}
