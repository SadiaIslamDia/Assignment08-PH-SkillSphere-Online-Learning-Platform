export default function HomePage() {
  return (
    <main className="flex-1 flex items-center justify-center p-8">
      <div className="text-center space-y-4">
        <span className="badge bg-orange-100 text-orange-700 border-orange-200 px-4 py-3 font-semibold">
          Welcome to SkillSphere
        </span>
        <h1 className="text-4xl font-bold text-gray-900">
          SkillSphere Online Learning Platform
        </h1>
        <p className="text-gray-600 max-w-md mx-auto">
          Upgrade your skills with beginner-friendly and industry-ready courses.
        </p>
        <button className="btn bg-orange-600 hover:bg-orange-700 text-white border-none">
          Explore Courses
        </button>
      </div>
    </main>
  );
}
