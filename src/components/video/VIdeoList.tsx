import { VideoInterface } from "@/interfaces/interfaces";

// interface Props {
//   videos: VideoInterface[];
//   onSelect: (video: VideoInterface) => void;
//   progressMap: Record<string, number>;
// }

// export const VideoList: React.FC<Props> = ({ videos, onSelect, progressMap }) => (
//   <div>
//     <h3 className="text-xl font-semibold mb-4">Videos</h3>
//     <div className="space-y-3">
//       {videos.length === 0 ? (
//         <p className="text-gray-500">No videos available yet.</p>
//       ) : (
//         videos.map((video) => {
//           const watched = progressMap[video._id] || 0;
//           const percent = video.duration
//             ? Math.floor((watched / video.duration) * 100)
//             : 0;

//           return (
//             <div
//               key={video._id}
//               className="p-4 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition flex justify-between items-center"
//               onClick={() => onSelect(video)}
//             >
//               <span>{video.title}</span>
//               <span className="text-sm text-gray-400">{percent}% watched</span>
//             </div>
//           );
//         })
//       )}
//     </div>
//   </div>
// );
interface Props {
  videos: VideoInterface[];
  onSelect: (video: VideoInterface) => void;
  progressMap?: Record<string, number>;
}

export const VideoList: React.FC<Props> = ({ videos, onSelect, progressMap }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">Videos</h3>
    <div className="space-y-3">
      {videos.length === 0 ? (
        <p className="text-gray-500">No videos available yet.</p>
      ) : (
        videos.map((video) => {
          const watched = progressMap?.[video._id] ?? 0;
          const progressPercent = video.duration
            ? Math.floor((watched / video.duration) * 100)
            : 0;

          return (
            <div
              key={video._id}
              className="p-4 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition flex justify-between items-center"
              onClick={() => onSelect(video)}
            >
              <span>{video.title}</span>
              <span>{progressPercent}%</span>
            </div>
          );
        })
      )}
    </div>
  </div>
);
