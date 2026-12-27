import Image from "next/image";
import instructors from "@/data/instructors.json";

export default function TopInstructors() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
          Meet Your Mentors
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Top Instructors
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Learn from experienced professionals who love teaching practical
          skills.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {instructors.map((instructor) => (
          <div
            key={instructor.id}
            className="bg-white rounded-2xl border border-orange-100 shadow-xs p-6 text-center space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden ring-4 ring-orange-100">
              <Image
                src={instructor.image}
                alt={instructor.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-gray-900">
                {instructor.name}
              </h3>
              <p className="text-xs font-semibold text-orange-600">
                {instructor.role}
              </p>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              {instructor.bio}
            </p>

            <div className="pt-2 border-t border-orange-50 text-xs font-medium text-gray-500">
              {instructor.coursesCount} Courses Published
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
