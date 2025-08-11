"use client";

import { useEffect, useRef, useState } from "react";
import { updateProgress } from "@/lib/api";
import { VideoInterface } from "@/interfaces/interfaces";
import YouTube, { YouTubePlayer } from "react-youtube";

interface Props {
  courseId: string;
  video: VideoInterface;
  savedProgress: number; // in seconds
  onProgressSaved: (watched: number) => void;
}

export default function VideoPlayerWithProgress({
  courseId,
  video,
  savedProgress,
  onProgressSaved,
}: Props) {
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [watched, setWatched] = useState(savedProgress);

  // Extract YouTube ID from embed/watch URLs
  const extractVideoId = (url: string) => {
    const regex =
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : "";
  };

  const handleReady = (event: { target: YouTubePlayer }) => {
    playerRef.current = event.target;
    if (savedProgress > 0) {
      playerRef.current.seekTo(savedProgress, true);
    }
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      if (playerRef.current) {
        const currentTime = await playerRef.current.getCurrentTime();
        setWatched(currentTime);

        // Save progress to backend
        await updateProgress({
          courseId,
          videoId: video._id,
          watchedDuration: Math.floor(currentTime),
          videoDuration: video.duration || 480, // fallback if duration missing
        });

        // Let parent update its state too
        onProgressSaved(Math.floor(currentTime));
      }
    }, 5000); // every 5 seconds

    return () => clearInterval(interval);
  }, [courseId, video, onProgressSaved]);

  return (
    <div className="w-full mb-6">
      <h2 className="text-xl font-semibold mb-2">{video.title}</h2>
      <YouTube
        videoId={extractVideoId(video.url)}
        onReady={handleReady}
        opts={{
          width: "100%",
          height: "480",
          playerVars: {
            autoplay: 0,
            modestbranding: 1,
            rel: 0,
            start: Math.floor(savedProgress),
          },
        }}
        className="w-full rounded-md overflow-hidden"
      />
    </div>
  );
}
