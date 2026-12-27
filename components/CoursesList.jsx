"use client";

import { useState } from "react";
import CourseCard from "@/components/CourseCard";

export default function CoursesList({ courses }) {
  const [searchText, setSearchText] = useState("");

  // Filter courses by title (case-insensitive)
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="max-w-md mx-auto">
        <label className="input input-bordered flex items-center gap-2 bg-white border-orange-200 focus-within:border-orange-500 rounded-xl w-full shadow-xs">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-4 h-4 text-orange-500"
          >
            <path
              fillRule="evenodd"
              d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search courses by title..."
            className="grow text-sm text-gray-800"
          />
          {searchText && (
            <button
              type="button"
              onClick={() => setSearchText("")}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Clear
            </button>
          )}
        </label>
      </div>

      {/* Courses Grid or Empty State */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              buttonLabel="Details"
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-orange-100">
          <p className="text-xl font-semibold text-gray-800">No course found</p>
          <p className="text-sm text-gray-500 mt-1">
            Try searching with a different course title.
          </p>
        </div>
      )}
    </div>
  );
}
