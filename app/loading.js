export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-4">
      <span className="loading loading-spinner loading-lg text-orange-600" />
      <p className="text-sm font-medium text-gray-600">Loading SkillSphere...</p>
    </div>
  );
}
