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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto">
      <div>
        <label>Course Title</label>
        <input
          type="text"
          {...register("title")}
          className="w-full border p-2 rounded"
        />
        {errors.title && <p className="text-red-500">{errors.title.message}</p>}
      </div>

      <div>
        <label>Description</label>
        <textarea
          {...register("description")}
          className="w-full border p-2 rounded"
        />
        {errors.description && <p className="text-red-500">{errors.description.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {isSubmitting ? "Creating..." : "Create Course"}
      </button>
    </form>
  );
}
