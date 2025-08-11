/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser } from "@/lib/api";
import { useRouter } from "next/navigation";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormData = z.infer<typeof schema>;

export default function RegisterForm() {
  const router = useRouter()
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<RegisterFormData>({
      resolver: zodResolver(schema),
    });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data);
      alert("Registration successful! You can now log in.");
      router.push("/login")
    } catch (error: any) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 lg:min-w-[400px] max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Create Your Account</h2>

      <div>
        <label htmlFor="name" className="block mb-1 font-medium text-gray-700">Name</label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className={`w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Your full name"
        />
        {errors.name && <p className="text-red-500 mt-1 text-sm">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block mb-1 font-medium text-gray-700">Email</label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={`w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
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
          className={`w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Choose a strong password"
        />
        {errors.password && <p className="text-red-500 mt-1 text-sm">{errors.password.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded shadow transition disabled:opacity-50"
      >
        {isSubmitting ? "Registering..." : "Register"}
      </button>
    </form>

  );
}
