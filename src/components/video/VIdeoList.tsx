import { VideoInterface } from "@/interfaces/interfaces";

interface Props {
  videos: VideoInterface[];
  onSelect: (video: VideoInterface) => void;
}

export const VideoList: React.FC<Props> = ({ videos, onSelect }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">Videos</h3>
    <div className="space-y-3">
      {videos.length === 0 ? (
        <p className="text-gray-500">No videos available yet.</p>
      ) : (
        videos.map((video) => (
          <div
            key={video._id}
            className="p-4 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition"
            onClick={() => onSelect(video)}
          >
            {video.title}
          </div>
        ))
      )}
    </div>
  </div>
);