import courses from "@/data/courses.json";
import CoursesList from "@/components/CoursesList";

export const metadata = {
  title: "All Courses - SkillSphere",
};

export default function CoursesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
          Course Catalog
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          All Courses
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Browse all available skill-based courses and find the right one for
          your learning goals.
        </p>
      </div>

      <CoursesList courses={courses} />
    </section>
  );
}
