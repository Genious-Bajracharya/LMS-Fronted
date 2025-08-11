"use client";

import { useEffect, useState } from "react";
import { getAllUsers } from "@/lib/api";   // your existing API helper
import { getCourses } from "@/lib/api"; // your existing API helper

export default function AdminDashboard() {
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [totalCourses, setTotalCourses] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const usersData = await getAllUsers();
        const coursesData = await getCourses();

        // Assuming your API returns data as { success: true, users: [...] } or { success: true, courses: [...] }
        setTotalUsers(usersData.length ?? 0);
        setTotalCourses(coursesData.length ?? 0);
      } catch (error) {
        console.error("Failed to fetch stats", error);
        setTotalUsers(0);
        setTotalCourses(0);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-white text-center">
        Loading stats...
      </div>
    );
  }

  return (
    <div className="p-8 bg-black/90 text-white min-h-screen ">
      <h1 className="text-4xl font-bold mb-6">Admin Dashboard</h1>
      <p className="text-lg text-gray-300 mb-10">
        Welcome to the admin dashboard. Use the sidebar to navigate Users and Courses.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-700 rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Total Users</h2>
          <p className="text-3xl">{totalUsers}</p>
        </div>

        <div className="bg-gray-700 rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Total Courses</h2>
          <p className="text-3xl">{totalCourses}</p>
        </div>

        <div className="bg-gray-700 rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Active Sessions</h2>
          <p className="text-3xl">89</p>
        </div>
      </div>
    </div>
  );
}
