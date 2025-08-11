/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import React, { useEffect, useState } from "react";
import CourseCard from "@/components/common/cards/CourseCard";
import { getCourses } from "@/lib/api";

const CourseList = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getCourses(); // your custom function
        setCourses(data);
      } catch (err: any) {
        console.error("Error loading courses:", err);
        setError("Failed to load courses.");
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  if (loading) return <div className="p-8">Loading courses...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 min-h-screen plr">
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