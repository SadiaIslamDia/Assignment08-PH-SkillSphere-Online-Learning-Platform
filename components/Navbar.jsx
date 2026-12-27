"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import UserAvatar from "@/components/UserAvatar";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/courses", label: "Courses" },
    { href: "/my-profile", label: "My Profile" },
  ];

  async function handleLogout() {
    try {
      await authClient.signOut();
      toast.success("Logged out successfully!");
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to logout. Please try again.");
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-orange-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center text-lg shadow-sm">
              S
            </span>
            <span className="text-gray-900">
              Skill<span className="text-orange-600">Sphere</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-orange-600 font-semibold"
                      : "text-gray-600 hover:text-orange-600"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {isPending ? (
              <span className="loading loading-spinner loading-sm text-orange-600" />
            ) : session?.user ? (
              <div className="flex items-center gap-3">
                <Link href="/my-profile" title={session.user.name || "My Profile"}>
                  <UserAvatar
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="w-9 h-9 rounded-full object-cover border-2 border-orange-200"
                  />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white border-none"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn btn-sm btn-ghost text-gray-700 hover:text-orange-600"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white border-none"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden btn btn-ghost btn-sm"
            aria-label="Toggle mobile menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-orange-100 space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive
                      ? "bg-orange-50 text-orange-600 font-semibold"
                      : "text-gray-700 hover:bg-orange-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-2 flex flex-col gap-2 px-3">
              {isPending ? (
                <span className="loading loading-spinner loading-sm text-orange-600" />
              ) : session?.user ? (
                <div className="flex items-center justify-between pt-2 border-t border-orange-50">
                  <div className="flex items-center gap-2">
                    <UserAvatar
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full object-cover border border-orange-200"
                    />
                    <span className="text-sm font-medium text-gray-800">
                      {session.user.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white border-none"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="btn btn-sm btn-outline border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white border-none"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
