"use client";

import { useEffect, useState, useRef } from "react";
import { updateProgress } from "@/lib/api";
import { VideoInterface } from "@/interfaces/interfaces";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import debounce from "lodash.debounce";

interface Props {
  courseId: string;
  video: VideoInterface;
  savedProgress: number; // seconds
  onProgressSaved: (watched: number) => void;
}

export default function VideoPlayerWithProgress({
  courseId,
  video,
  savedProgress,
  onProgressSaved,
}: Props) {
  const [watched, setWatched] = useState(savedProgress);
  const dur = video.duration ;

  // Reset watched when video changes or savedProgress changes
  useEffect(() => {
    setWatched(savedProgress);
  }, [video._id, savedProgress]);

  // Debounced API update to reduce requests
  const debouncedUpdate = useRef(
  debounce(async (watchedSeconds: number) => {
    try {
      console.log("Sending progress update:", {
        courseId,
        videoId: video._id,
        watchedDuration: watchedSeconds,
        videoDuration: dur,
      });
      await updateProgress({
        courseId,
        videoId: video._id,
        watchedDuration: watchedSeconds,
        videoDuration: dur,
      });
      onProgressSaved(watchedSeconds);
    } catch (error) {
      console.error("Failed to update progress", error);
    }
  }, 1000)
).current;


  const handleProgressUpdate = (newWatched: number) => {
    setWatched(newWatched);
    debouncedUpdate(newWatched);
  };

  return (
    <VideoPlayer
      video={video}
      watched={watched}
      onProgressUpdate={handleProgressUpdate}
    />
  );
}
