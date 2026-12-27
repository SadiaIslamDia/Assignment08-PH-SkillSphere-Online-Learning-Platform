import Image from "next/image";
import Link from "next/link";

export default function CourseCard({ course, buttonLabel = "View Details" }) {
  return (
    <div className="card bg-white border border-orange-100 shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden flex flex-col">
      <figure className="relative h-48 w-full bg-orange-50">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="absolute top-3 left-3 badge bg-orange-600 text-white border-none text-xs font-medium">
          {course.category}
        </span>
      </figure>

      <div className="card-body p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600">
            Instructor: <span className="font-medium text-gray-800">{course.instructor}</span>
          </p>
        </div>

        <div className="pt-3 border-t border-orange-50 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-sm font-semibold text-orange-600">
            <span>★</span>
            <span>{course.rating}</span>
          </div>

          <Link
            href={`/courses/${course.id}`}
            className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white border-none rounded-lg"
          >
            {buttonLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
