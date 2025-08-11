/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import CourseCard from "@/components/common/cards/CourseCard";
import { getCourses } from "@/lib/api";
import Link from "next/link";

const CourseList = async () => {
    const courses = await getCourses();
    
    return (
        <div className="plr space-y-8">
            <Link href="/admin/addcourse" className="inline-block">
                <button
                    type="button"
                    className="px-5 py-2 bg-blue-600 text-white rounded-md shadow-md
                            hover:bg-blue-700 transition-colors duration-300 focus:outline-none
                            focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
                >
                    Add Course
                </button>
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-h-screen">
            {courses.map((course: any) => (
                <CourseCard
                key={course._id}
                id={course._id}
                title={course.title}
                description={course.description}
                completionPercent={course.completionPercent || 0}
                
                />
            ))}
            </div>
        </div>
    );
};

export default CourseList;
