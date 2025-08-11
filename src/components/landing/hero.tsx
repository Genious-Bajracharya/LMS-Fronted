import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white h-screen flex flex-col justify-center items-center px-8 shadow-lg ">
      <h1 className="text-5xl font-bold mb-6 text-center">
        Welcome to Mini LMS Dashboard
      </h1>
      <p className="text-xl max-w-xl text-center mb-10">
        Manage your courses, track student progress, and grow your learning platform easily.
      </p>

      <Link
        href="/courses"
        className="bg-black px-8 py-3 rounded-lg text-white font-semibold hover:bg-gray-800 transition-colors duration-300"
      >
        Take a look at our courses
      </Link>
    </section>
  );
}
