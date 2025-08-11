"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { deleteUserById, getAllUsers } from "@/lib/api";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () =>{
    setLoading(true)
    const users = await getAllUsers()
    setUsers(users)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      await deleteUserById(id);
      setUsers((prevUsers) => prevUsers.filter(user => user._id !== id));

      alert("User deleted successfully.");
    } catch (error) {
      alert("Failed to delete user.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="plr text-white">
        <h1 className="text-3xl font-semibold mb-6">Manage Users</h1>

        {loading && <p>Loading users...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        {!loading && !error && (
            <table className="min-w-full bg-gray-800 rounded-md overflow-hidden">
            <thead className="bg-gray-700 text-white">
                <tr>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Email</th>
                <th className="text-left px-4 py-2">Role</th>
                <th className="text-center px-4 py-2">Actions</th>
                </tr>
            </thead>
            <tbody>
                {users.length === 0 && (
                <tr>
                    <td colSpan={4} className="text-center py-6 text-gray-400">
                    No users found.
                    </td>
                </tr>
                )}
                {users.map((user) => (
                <tr
                    key={user._id}
                    className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer"
                >
                    <td className="px-4 py-2">
                    <Link href={`/admin/users/${user._id}`} >
                        <p className="text-white hover:underline">{user.name}</p>
                    </Link>
                    </td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2">{user.role}</td>
                    <td className="px-4 py-2 text-center">
                    <button
                        onClick={() => handleDelete(user._id)}
                        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
                    >
                        Delete
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        )}
        </div>
  );
}
