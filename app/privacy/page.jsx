export const metadata = {
  title: "Privacy Policy - SkillSphere",
};

export default function PrivacyPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="text-sm text-gray-500">Last updated: December 2026</p>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          <h2 className="text-xl font-semibold text-gray-900">
            1. Information We Collect
          </h2>
          <p>
            When you create an account on SkillSphere, we collect your name,
            email address, and profile photo URL so we can display your profile
            and keep your session active.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">
            2. How We Use Information
          </h2>
          <p>
            Your information is used only to authenticate your account, show
            protected course details, and personalize your profile page.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">
            3. Cookies &amp; Sessions
          </h2>
          <p>
            We use secure session cookies to keep you logged in across page
            reloads. We do not sell your personal information to third parties.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">
            4. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please email
            us at support@skillsphere.edu.
          </p>
        </div>
      </div>
    </section>
  );
}
