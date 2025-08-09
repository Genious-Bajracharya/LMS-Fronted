import React from "react";
import CourseCard from "@/components/common/cards/CourseCard";
import { getCourses } from "@/lib/api";

const CourseList = async () => {
  const courses = await getCourses();

  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-black min-h-screen">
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
  );
};

export default CourseList;
