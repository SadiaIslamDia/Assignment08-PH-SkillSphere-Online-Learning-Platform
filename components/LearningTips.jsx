const tips = [
  {
    tag: "Study Technique",
    title: "Practice Active Recall",
    description:
      "After each lesson, close your notes and write down the main concepts or build a tiny example from memory.",
  },
  {
    tag: "Time Management",
    title: "Use 25-Minute Focus Blocks",
    description:
      "Study in short 25-minute Pomodoro sessions with a 5-minute break to stay consistent without burning out.",
  },
  {
    tag: "Study Technique",
    title: "Learn by Building Projects",
    description:
      "Apply every new topic right away in a small real-world project instead of only watching video lectures.",
  },
  {
    tag: "Time Management",
    title: "Set a Weekly Study Schedule",
    description:
      "Pick fixed hours each week for your lessons so learning becomes a steady habit rather than a last-minute rush.",
  },
];

export default function LearningTips() {
  return (
    <section className="bg-orange-50/70 border-y border-orange-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
            Study Smarter
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Learning Tips &amp; Time Management
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Simple habits to help you finish courses faster and remember what
            you learn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-orange-100 shadow-xs space-y-3"
            >
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-orange-100 text-orange-700">
                {tip.tag}
              </span>
              <h3 className="text-lg font-bold text-gray-900">{tip.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
