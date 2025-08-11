"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = Cookies.get("authtoken");
    setIsLoggedIn(!!token);
  }, [pathname]); // run this effect every time route changes

  const logout = () => {
    Cookies.remove("authtoken");
    Cookies.remove("role");
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full">
      <Link href="/" className="text-xl font-bold hover:text-indigo-400">
        Mini LMS
      </Link>

      <div className="space-x-6 flex items-center">
        <Link
          href="/courses"
          className="hover:text-indigo-400 transition-colors duration-200"
        >
          Courses
        </Link>

        {isLoggedIn ? (
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 transition-colors duration-200 px-4 py-2 rounded-md font-semibold"
          >
            Logout
          </button>
        ) : (
          <Link
            href="/login"
            className="bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200 px-4 py-2 rounded-md font-semibold"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
