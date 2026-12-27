import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center text-base">
                S
              </span>
              <span className="text-white">
                Skill<span className="text-orange-500">Sphere</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              An online learning platform to explore skill-based programs,
              watch lessons, and grow your career with industry experts.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold text-base">Contact Info</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: support@skillsphere.edu</li>
              <li>Phone: +880 1700-000000</li>
              <li>Address: Dhaka, Bangladesh</li>
            </ul>
          </div>

          {/* Legal & Social Links */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold text-base">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/terms"
                  className="text-gray-400 hover:text-orange-400 transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-400 hover:text-orange-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>

            <div className="pt-2 flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-orange-400 text-sm"
              >
                Facebook
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-orange-400 text-sm"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-orange-400 text-sm"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} SkillSphere. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
