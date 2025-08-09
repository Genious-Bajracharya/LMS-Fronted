'use client'
import React from "react";
import { useRouter } from "next/navigation";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  completionPercent?: number; 
}

const CourseCard: React.FC<CourseCardProps> = ({ id, title, description, completionPercent = 0 }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/courses/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer border border-gray-800 rounded-md p-6 hover:bg-gray-900 transition-colors duration-200"
    >
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-gray-300 line-clamp-3">{description}</p>

      {completionPercent > 0 && (
        <div className="mt-4">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-white h-2 rounded-full"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
          <p className="mt-1 text-sm text-gray-300">{completionPercent}% completed</p>
        </div>
      )}
    </div>
  );
};

export default CourseCard;
