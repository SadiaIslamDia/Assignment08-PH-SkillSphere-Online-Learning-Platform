import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import courses from "@/data/courses.json";
import EnrollButton from "@/components/EnrollButton";

export default async function CourseDetailsPage({ params }) {
  const { id } = await params;

  // Verify the real session on the server (not just the cookie)
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/courses/${id}`)}`);
  }

  const course = courses.find((item) => String(item.id) === String(id));

  if (!course) {
    notFound();
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link
        href="/courses"
        className="inline-flex items-center text-sm font-semibold text-orange-600 hover:text-orange-700"
      >
        &larr; Back to All Courses
      </Link>

      <div className="bg-white rounded-3xl border border-orange-100 shadow-sm overflow-hidden">
        <div className="relative h-64 sm:h-80 w-full bg-orange-50">
          <Image
            src={course.image}
            alt={course.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          <span className="absolute top-4 left-4 badge bg-orange-600 text-white border-none px-3 py-3 font-semibold">
            {course.category}
          </span>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900">
              {course.title}
            </h1>

            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 font-medium">
                Instructor: {course.instructor}
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                Duration: {course.duration}
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                Level: {course.level}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-semibold">
                ★ {course.rating}
              </span>
            </div>

            <p className="text-gray-700 leading-relaxed text-base">
              {course.description}
            </p>
          </div>

          {/* Curriculum */}
          <div className="space-y-4 pt-4 border-t border-orange-100">
            <h2 className="text-xl font-bold text-gray-900">
              Course Curriculum
            </h2>
            <ul className="space-y-3">
              {course.curriculum.map((lesson, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-orange-50/60 border border-orange-100"
                >
                  <span className="w-7 h-7 rounded-full bg-orange-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-gray-800">
                    {lesson}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <EnrollButton title={course.title} />
          </div>
        </div>
      </div>
    </section>
  );
}
