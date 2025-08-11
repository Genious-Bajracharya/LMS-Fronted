// "use client";

// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { createVideo } from "@/lib/api";

// const schema = z.object({
//   courseId: z.string().min(1, "Course ID is required"),
//   title: z.string().min(3, "Video title must be at least 3 characters"),
//   url: z.string().url("Must be a valid URL"),
// });

// type VideoFormData = z.infer<typeof schema>;

// export default function VideoForm() {
//   const { register, handleSubmit, formState: { errors, isSubmitting } } =
//     useForm<VideoFormData>({
//       resolver: zodResolver(schema),
//     });

//   const onSubmit = async (data: VideoFormData) => {
   
//     try {
//       await createVideo({
//       courseId: data.courseId,
//       title: data.title,
//       url: data.url,
//     });
//       alert("Video added successfully!");
//     } catch (error: any) {
//       alert(error.response?.data?.message || "Failed to add video");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto">
//       <div>
//         <label>Course ID</label>
//         <input
//           type="text"
//           {...register("courseId")}
//           className="w-full border p-2 rounded"
//         />
//         {errors.courseId && <p className="text-red-500">{errors.courseId.message}</p>}
//       </div>

//       <div>
//         <label>Video Title</label>
//         <input
//           type="text"
//           {...register("title")}
//           className="w-full border p-2 rounded"
//         />
//         {errors.title && <p className="text-red-500">{errors.title.message}</p>}
//       </div>

//       <div>
//         <label>Video URL</label>
//         <input
//           type="text"
//           {...register("url")}
//           className="w-full border p-2 rounded"
//         />
//         {errors.url && <p className="text-red-500">{errors.url.message}</p>}
//       </div>

//       <button
//         type="submit"
//         disabled={isSubmitting}
//         className="bg-purple-500 text-white px-4 py-2 rounded"
//       >
//         {isSubmitting ? "Adding..." : "Add Video"}
//       </button>
//     </form>
//   );
// }
