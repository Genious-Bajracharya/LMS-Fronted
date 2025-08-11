"use client";

import { useState } from "react";
import { updateProgress } from "@/lib/api";
import { VideoInterface } from "@/interfaces/interfaces";
import { VideoPlayer } from "@/components/video/VideoPlayer";

interface Props {
  courseId: string;
  video: VideoInterface;
  savedProgress: number; // starting point in seconds
  onProgressSaved: (watched: number) => void;
}

export default function VideoPlayerWithProgress({
  courseId,
  video,
  savedProgress,
  onProgressSaved,
}: Props) {
  const [watched, setWatched] = useState(savedProgress);

  const handleProgressUpdate = async (newWatched: number) => {
    setWatched(newWatched);
    await updateProgress({
      courseId,
      videoId: video._id,
      watchedDuration: newWatched,
      videoDuration: 480, // replace with real duration if possible
    });
    onProgressSaved(newWatched);
  };

  return (
    <VideoPlayer
      video={video}
      watched={watched}
      onProgressUpdate={handleProgressUpdate}
    />
  );
}
