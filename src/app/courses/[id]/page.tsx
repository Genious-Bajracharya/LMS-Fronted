// "use client";

// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";
// import { getCourseById, getProgress } from "@/lib/api";
// import { VideoList } from "@/components/video/VIdeoList";
// import VideoPlayerWithProgress from "@/components/video/VideoPlayerWithProgress";
// import { VideoInterface, CourseInterface } from "@/interfaces/interfaces";

// export default function CourseDetail() {
//   const { id } = useParams();
//   const [course, setCourse] = useState<CourseInterface | null>(null);
//   const [selectedVideo, setSelectedVideo] = useState<VideoInterface | null>(null);
//   const [progressMap, setProgressMap] = useState<Record<string, number>>({});
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!id) return;

//     async function fetchData() {
//       setLoading(true);
//       try {
//         const courseData = await getCourseById(id as string);
//         setCourse(courseData);

//         const progressData = await getProgress(id as string);
//         const map: Record<string, number> = {};
//         progressData?.forEach((p: any) => {
//           if (p?.video?._id && typeof p.watchedDuration === "number") {
//             map[p.video._id] = p.watchedDuration;
//           }
//         });
//         setProgressMap(map);

//         // Set first video as selected by default
//         if (courseData?.videos?.length > 0) {
//           setSelectedVideo(courseData.videos[0]);
//         }
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchData();
//   }, [id]);

//   if (loading) {
//     return <div className="text-white p-4">Loading course...</div>;
//   }

//   if (!course) {
//     return <div className="text-white p-4">Course not found</div>;
//   }

//   if (!course.videos || course.videos.length === 0) {
//     return <div className="text-white p-4">No videos available for this course.</div>;
//   }

//   // Calculate course completion based on real video durations (assuming course.videos have 'duration' in seconds)
//   const totalDuration = course.videos.reduce((sum, video) => sum + (video.duration || 0), 0);
//   const totalWatched = course.videos.reduce(
//     (sum, video) => sum + (progressMap[video._id] || 0),
//     0
//   );
//   const completionPercent =
//     totalDuration > 0 ? Math.min(Math.floor((totalWatched / totalDuration) * 100), 100) : 0;

//   return (
//     <div className="min-h-screen bg-black text-white p-8">
//       {/* Course Header */}
//       <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
//       <p className="mb-4 text-gray-400">{course.description}</p>

//       {/* Course Completion */}
//       <div className="mb-6">
//         <p className="text-sm text-gray-400">Course Completion</p>
//         <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
//           <div
//             className="bg-white h-2 rounded-full transition-all duration-300"
//             style={{ width: `${completionPercent}%` }}
//           />
//         </div>
//         <p className="text-sm mt-1 text-gray-400">{completionPercent}% complete</p>
//       </div>

//       {/* Video Player */}
//       {selectedVideo && progressMap && (
//         <VideoPlayerWithProgress
//           courseId={id as string}
//           video={selectedVideo}
//           savedProgress={progressMap[selectedVideo._id] ?? 0}
//           onProgressSaved={(watched) =>
//             setProgressMap((prev) => ({
//               ...prev,
//               [selectedVideo._id]: watched,
//             }))
//           }
//         />
//       )}

//       {/* Video List */}
//       <VideoList videos={course.videos} onSelect={setSelectedVideo} progressMap={progressMap} />
//     </div>
//   );
// }
"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getCourseById, getProgress } from "@/lib/api";
import { VideoList } from "@/components/video/VIdeoList";
import VideoPlayerWithProgress from "@/components/video/VideoPlayerWithProgress";
import { VideoInterface, CourseInterface } from "@/interfaces/interfaces";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState<CourseInterface | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoInterface | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (!id) return;

  async function fetchData() {
    setLoading(true);
    try {
      const courseData = await getCourseById(id as string);
      console.log("Course data fetched:", courseData);  // <-- log course data
      setCourse(courseData);

      const progressData = await getProgress(id as string);
      console.log("Progress data fetched:", progressData); 
      console.log("Fetched course videos:", courseData.videos); // <-- log raw progress data

      const map: Record<string, number> = {};
      progressData?.forEach((p: any) => {
        if (p?.video?._id && typeof p.watchedDuration === "number") {
          map[p.video._id] = p.watchedDuration;
        }
      });
      console.log("Progress map constructed:", map);  // <-- log progress map

      setProgressMap(map);

      // Set first video as selected by default
      if (courseData?.videos?.length > 0) {
        setSelectedVideo(courseData.videos[0]);
        console.log("Selected first video:", courseData.videos[0]);  // <-- log selected video
      }
    } catch (error) {
      console.error("Error in fetchData:", error);
    } finally {
      setLoading(false);
    }
  }

  fetchData();
}, [id]);

  if (loading) return <div className="text-white p-4">Loading course...</div>;
  if (!course) return <div className="text-white p-4">Course not found</div>;
  if (!course.videos || course.videos.length === 0)
    return <div className="text-white p-4">No videos available for this course.</div>;

  // Calculate course completion based on real video durations
  const totalDuration = course.videos.reduce((sum, video) => sum + (video.duration || 0), 0);
  const totalWatched = course.videos.reduce(
    (sum, video) => sum + (progressMap[video._id] || 0),
    0
  );
  const completionPercent =
    totalDuration > 0 ? Math.min(Math.floor((totalWatched / totalDuration) * 100), 100) : 0;

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
      <p className="mb-4 text-gray-400">{course.description}</p>

      <div className="mb-6">
        <p className="text-sm text-gray-400">Course Completion</p>
        <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
          <div
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
        <p className="text-sm mt-1 text-gray-400">{completionPercent}% complete</p>
      </div>

      {selectedVideo && (
        // <VideoPlayerWithProgress
        //   courseId={id as string}
        //   video={selectedVideo}
        //   savedProgress={progressMap[selectedVideo._id] ?? 0}
        //   onProgressSaved={(watched) =>
        //     setProgressMap((prev) => ({
        //       ...prev,
        //       [selectedVideo._id]: watched,
        //     }))
        //   }
        // />
        <VideoPlayerWithProgress
          courseId={id as string}
          video={selectedVideo}
          savedProgress={progressMap[selectedVideo._id] ?? 0}
          onProgressSaved={(watched) =>
            setProgressMap((prev) => ({
              ...prev,
              [selectedVideo._id]: watched,
            }))
          }
        />
      )}

      <VideoList videos={course.videos} onSelect={setSelectedVideo} progressMap={progressMap} />
    </div>
  );
}
