'use client'
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { deleteCourse } from "@/lib/api";
import Image from "next/image";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  completionPercent?: number; 
  isAdmin?: boolean;
}


const CourseCard: React.FC<CourseCardProps> = ({ id, title, description, completionPercent = 0 }) => {
  const [role, setRole] = useState<string | undefined>(undefined);
  const [token, setToken] = useState<string | undefined>(undefined);
  const router = useRouter();

  useEffect(() => {
    const cookieRole = Cookies.get("role");
    const tokencheck = Cookies.get('authtoken')
    setRole(cookieRole);
    setToken(tokencheck)
  }, []);

  const handleDelete = async () => {
    
  const confirmed = window.confirm("Are you sure you want to delete this course?");
  if (!confirmed) return;

  try {
    const deleted = await deleteCourse(id as string);
    console.log("Course deleted:", deleted);
  } catch (error) {
    console.error("Failed to delete course:", error);
  }
};

  const handleClick = () => {
    if(!token){
      router.push('/login')
      alert("You need to login first")
    }
    else{
      if(role==="admin"){
        router.push(`/admin/courses/${id}`)
      }
      else{
        router.push(`/courses/${id}`);
      }
    }
  };

  return (
    <div
      onClick={handleClick}
      className="w-full  max-w-sm h-fit cursor-pointer rounded-lg border border-gray-700 bg-gray-900 p-4 shadow-sm hover:shadow-md hover:border-gray-500 transition-all duration-300"
    >
      <div className="w-full h-[150px] lg:h-[200px]">
        <Image
        src={"/course.webp"}
        alt="courses"
        width={400}
        height={400}
        className="w-full h-full object-cover"/>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-white truncate">{title}</h2>
        <p className="text-sm text-gray-400 line-clamp-2">{description}</p>

        {completionPercent > 0 && (
          <div className="mt-3">
            <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-1.5 transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-gray-400 text-right">{completionPercent}%</p>
          </div>
        )}
      </div>
      { role==="admin" &&
        <div onClick={(e) => {
          e.stopPropagation(); // ✅ Prevents card click
          handleDelete();
        }}
        className="px-8 py-2 bg-red-500 text-center text-white ">Delete</div>
      }
    </div>
  );
};

export default CourseCard;
