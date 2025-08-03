import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-4 py-20 bg-white">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
        Hi, I'm Adam McElroy
      </h1>
      <p className="text-xl md:text-2xl text-gray-700 mb-6">
        Frontend Developer | React & TypeScript Enthusiast
      </p>
      <p className="max-w-xl text-gray-600 mb-8">
        I build fast, modern, and accessible web applications. Passionate about
        clean code, great UX, and continuous learning.
      </p>
      <Link
        to="/projects"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors">
        View My Work
      </Link>
    </section>
  );
}
