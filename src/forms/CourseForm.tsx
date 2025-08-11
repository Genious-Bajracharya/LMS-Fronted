/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCourse } from "@/lib/api";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

type CourseFormData = z.infer<typeof schema>;

export default function CourseForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<CourseFormData>({
      resolver: zodResolver(schema),
    });

  const onSubmit = async (data: CourseFormData) => {
    try {
      await createCourse(data);
      alert("Course created successfully!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to create course");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-lg mx-auto text-black p-8 rounded-lg shadow-md">
      <div>
        <label className="block mb-2 font-semibold text-gray-700">Course Title</label>
        <input
          type="text"
          {...register("title")}
          className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          placeholder="Enter course title"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      <div>
        <label className="block mb-2 font-semibold text-gray-700">Description</label>
        <textarea
          {...register("description")}
          className="w-full border border-gray-300 rounded-md p-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          placeholder="Write a short course description"
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 rounded-md transition"
      >
        {isSubmitting ? "Creating..." : "Create Course"}
      </button>
    </form>

  );
}
