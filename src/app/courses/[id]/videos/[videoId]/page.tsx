import React from "react";
import { getVideoById, getCourseById, updateProgress } from "@/lib/api";
import Link from "next/link";

interface Props {
  params: {
    courseId: string;
    videoId: string;
  };
}

interface Video {
  _id: string;
  title: string;
  url: string; // YouTube URL or any video URL
}

interface Course {
  _id: string;
  title: string;
}

export default async function VideoPage({ params }: Props) {
  const { courseId, videoId } = params;

  // Fetch data server-side
  const [course, video] = await Promise.all([
    getCourseById(courseId),
    getVideoById(videoId),
  ]);

  // TODO: Add progress fetching and updating logic on client side

  return (
    <main className="max-w-3xl mx-auto p-8 bg-black min-h-screen text-white">
      <Link href={`/courses/${courseId}`}>
        <a className="text-gray-400 hover:text-white underline mb-4 inline-block">
          &larr; Back to {course.title}
        </a>
      </Link>

      <h1 className="text-3xl font-bold mb-6">{video.title}</h1>

      {/* Embedded video player */}
      <div className="aspect-w-16 aspect-h-9 mb-6">
        <iframe
          src={video.url}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-md"
        />
      </div>

      {/* Progress UI placeholder */}
      <div>
        <p className="text-gray-400">Your progress on this video: <strong>TODO%</strong></p>
        {/* Later add button or automatic tracking here */}
      </div>
    </main>
  );
}
