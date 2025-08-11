"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createVideo, deleteVideo, getCourseById, updateCourse } from "@/lib/api";

interface Video {
  _id: string;
  title: string;
  url: string;
  duration:string;
}

interface Course {
  _id: string;
  title: string;
  description: string;
  videos: Video[];
}

export default function AdminCourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [newVideo, setNewVideo] = useState({ title: "", url: "",duration:"" });
  const [editData, setEditData] = useState({ title: "", description: "",duration: "" });
  
  if (!id) {
    throw new Error("Missing course ID");
  }


  // Fetch course
  const fetchCourse = async () => {
    const res = await getCourseById(id as string)
    console.log(res)
    setCourse(res);
    setEditData({ title: res.title, description: res.description,duration: res.duration });
  };

  useEffect(() => {
    fetchCourse();
  }, []);

  // Update course
  const handleUpdateCourse = async () => {
    await updateCourse(id as string,editData)
    fetchCourse();
  };

  // Add video
  const handleAddVideo = async () => {
    await createVideo({courseId: id as string,...newVideo})
    setNewVideo({ title: "", url: "",duration:"" });
    fetchCourse();
  };

  // Delete video
  const handleDeleteVideo = async (videoId: string) => {
    await deleteVideo(videoId)
    fetchCourse();
  };

  if (!course) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen text-black">
  {/* Edit Course Info */}
  <section className="bg-white shadow-md p-6 rounded-lg max-w-3xl mx-auto">
    <h2 className="text-2xl font-bold mb-4">Edit Course Info</h2>
    <input
      type="text"
      className="border border-gray-300 rounded-md p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      value={editData.title}
      onChange={(e) => setEditData({ ...editData, title: e.target.value })}
      placeholder="Course Title"
    />
    <textarea
      className="border border-gray-300 rounded-md p-3 w-full mb-4 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      value={editData.description}
      onChange={(e) => setEditData({ ...editData, description: e.target.value })}
      placeholder="Course Description"
    />
    <button
      onClick={handleUpdateCourse}
      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-md transition"
    >
      Save Changes
    </button>
  </section>

  {/* Add Video */}
  <section className="bg-white shadow-md p-6 rounded-lg max-w-3xl mx-auto">
    <h2 className="text-2xl font-bold mb-4">Add New Video</h2>
    <input
      type="text"
      className="border border-gray-300 rounded-md p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      placeholder="Video Title"
      value={newVideo.title}
      onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
    />
    <input
      type="url"
      className="border border-gray-300 rounded-md p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      placeholder="Video URL"
      value={newVideo.url}
      onChange={(e) => setNewVideo({ ...newVideo, url: e.target.value })}
    />
    <input
      type="url"
      className="border border-gray-300 rounded-md p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      placeholder="Duration"
      value={newVideo.duration}
      onChange={(e) => setNewVideo({ ...newVideo, duration: e.target.value })}
    />
    <button
      onClick={handleAddVideo}
      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-md transition"
    >
      Add Video
    </button>
  </section>

  {/* Video List */}
  <section className="bg-white shadow-md p-6 rounded-lg max-w-3xl mx-auto">
    <h2 className="text-2xl font-bold mb-6">Videos</h2>
    {course.videos.length === 0 ? (
      <p className="text-gray-500">No videos yet</p>
    ) : (
      <ul className="space-y-3">
        {course.videos.map((v) => (
          <li key={v._id} className="flex justify-between items-center border-b border-gray-200 pb-2">
            <span
              onClick={() => setSelectedVideo(v.url)}
              className="cursor-pointer text-indigo-600 hover:underline truncate max-w-[70%]"
              title={v.title}
            >
              {v.title}
            </span>
            <button
              onClick={() => handleDeleteVideo(v._id)}
              className="text-red-600 hover:text-red-800 transition"
              aria-label={`Delete video ${v.title}`}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    )}
  </section>

  {/* Video Preview */}
  {selectedVideo && (
    <section className="bg-black p-4 rounded-lg max-w-4xl mx-auto">
      <iframe
        className="w-full h-96 rounded-md"
        src={selectedVideo}
        title="Video Player"
        allowFullScreen
      />
    </section>
  )}
</div>

  );
}
