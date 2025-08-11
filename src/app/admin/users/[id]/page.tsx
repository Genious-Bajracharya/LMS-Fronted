/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { getUserById } from "@/lib/api";


interface ProgressItem {
  _id: string;
  course: { _id: string; title: string };
  video: { _id: string; title: string };
  watchedDuration: number;
  videoDuration: number;
  completed: boolean;
}

interface UserDetail {
  _id: string;
  name: string;
  email: string;
  role: string;
  progress: ProgressItem[];
}

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        if (!id) return;

            async function fetchUser() {
                setLoading(true);
                setError(null);
                try {
                const userData = await getUserById(id as string);
                setUser(userData);
                } catch (err: any) {
                setError(err.message || "An error occurred");
                } finally {
                setLoading(false);
                }
            }

        fetchUser();
        }, [id]);

  return (
    <>
      <button
        onClick={() => router.back()}
        className="mb-4 px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
      >
        &larr; Back
      </button>

      {loading && <p>Loading user details...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {user && (
        <>
          <h1 className="text-3xl font-semibold mb-4">{user.name}</h1>
          <p className="mb-1">
            <strong>Email:</strong> {user.email}
          </p>
          <p className="mb-4">
            <strong>Role:</strong> {user.role}
          </p>

          <h2 className="text-2xl font-semibold mb-2">Progress</h2>
          {user.progress.length === 0 ? (
            <p className="text-gray-400">No progress recorded for this user.</p>
          ) : (
            <table className="min-w-full bg-gray-800 rounded-md overflow-hidden">
              <thead className="bg-gray-700 text-white">
                <tr>
                  <th className="text-left px-4 py-2">Course</th>
                  <th className="text-left px-4 py-2">Video</th>
                  <th className="text-left px-4 py-2">Watched Duration (s)</th>
                  <th className="text-left px-4 py-2">Video Duration (s)</th>
                  <th className="text-left px-4 py-2">Completed</th>
                </tr>
              </thead>
              <tbody>
                {user.progress.map((p) => (
                  <tr key={p._id} className="border-b border-gray-700 hover:bg-gray-700">
                    <td className="px-4 py-2">{p.course.title}</td>
                    <td className="px-4 py-2">{p.video.title}</td>
                    <td className="px-4 py-2">{p.watchedDuration}</td>
                    <td className="px-4 py-2">{p.videoDuration}</td>
                    <td className="px-4 py-2">
                      {p.completed ? (
                        <span className="text-green-400 font-semibold">Yes</span>
                      ) : (
                        <span className="text-yellow-400 font-semibold">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </>
  );
}
