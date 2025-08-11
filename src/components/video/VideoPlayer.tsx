import YouTube, { YouTubePlayer } from "react-youtube";
import { useRef, useEffect } from "react";
import { ProgressBar } from "./ProgressBar";
import { VideoInterface } from "@/interfaces/interfaces";

interface Props {
  video: VideoInterface;
  watched: number;
  onProgressUpdate: (watched: number) => void;
}

export const VideoPlayer: React.FC<Props> = ({ video, watched, onProgressUpdate }) => {
  const playerRef = useRef<YouTubePlayer | null>(null);

  const extractVideoId = (url: string) => {
    const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match?.[1] ?? "";
  };

  const onReady = (event: { target: YouTubePlayer }) => {
    playerRef.current = event.target;
    if (watched > 0) {
      event.target.seekTo(watched, true);
    }
  };

  const onStateChange = (event: { target: YouTubePlayer }) => {
    const current = event.target.getCurrentTime();
    onProgressUpdate(Math.floor(current));
  };

  useEffect(() => {
    playerRef.current = null; // reset when video changes
  }, [video._id]);

  // Use video.duration if exists, otherwise fallback to 480 seconds
  const videoDuration = video.duration ?? 480;

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">{video.title}</h2>
      <YouTube
        videoId={extractVideoId(video.url)}
        opts={{
          width: "100%",
          height: "480",
          playerVars: { autoplay: 0, modestbranding: 1, rel: 0 },
        }}
        onReady={onReady}
        onStateChange={onStateChange}
        className="w-full rounded-md overflow-hidden"
      />
      <ProgressBar watched={watched} total={videoDuration} />
    </div>
  );
};
