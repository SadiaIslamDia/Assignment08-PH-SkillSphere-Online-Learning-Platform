import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import CourseCard from "@/components/CourseCard";
import LearningTips from "@/components/LearningTips";
import TopInstructors from "@/components/TopInstructors";
import courses from "@/data/courses.json";

export default function HomePage() {
  // Sort courses by highest rating and take the top 3
  const popularCourses = [...courses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  // Pick 3 trending courses for the extra section
  const trendingCourses = courses.slice(4, 7);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Popular Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
              Top Rated
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Popular Courses
            </h2>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            View All Courses &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              buttonLabel="View Details"
            />
          ))}
        </div>
      </section>

      {/* Trending Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
              Hot Right Now
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Trending Courses
            </h2>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            Explore More &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              buttonLabel="View Details"
            />
          ))}
        </div>
      </section>

      {/* Learning Tips Section */}
      <LearningTips />

      {/* Top Instructors Section */}
      <TopInstructors />
    </div>
  );
}
