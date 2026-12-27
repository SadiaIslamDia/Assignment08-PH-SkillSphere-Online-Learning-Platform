export const metadata = {
  title: "Terms & Conditions - SkillSphere",
};

export default function TermsPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-gray-500">Last updated: December 2026</p>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          <h2 className="text-xl font-semibold text-gray-900">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using SkillSphere, you agree to follow these Terms
            and Conditions. If you do not agree, please do not use our platform.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">
            2. User Accounts
          </h2>
          <p>
            You are responsible for keeping your account password secure and for
            all activity that happens under your account. Please provide
            accurate name and email details when registering.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">
            3. Course Content
          </h2>
          <p>
            All course materials, lesson lists, and learning resources on
            SkillSphere are provided for personal educational use only.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">
            4. Changes to Terms
          </h2>
          <p>
            We may update these terms occasionally to improve our service.
            Continued use of SkillSphere means you accept the updated terms.
          </p>
        </div>
      </div>
    </section>
  );
}
