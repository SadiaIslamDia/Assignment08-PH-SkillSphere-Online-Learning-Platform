import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full text-center bg-white rounded-3xl border border-orange-100 shadow-sm p-8 sm:p-10 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-2xl font-extrabold">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Sorry, the page or course you are looking for does not exist or may
            have been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/"
            className="btn bg-orange-600 hover:bg-orange-700 text-white border-none rounded-xl"
          >
            Back to Home
          </Link>
          <Link
            href="/courses"
            className="btn btn-outline border-orange-200 text-gray-700 hover:bg-orange-50 rounded-xl"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
