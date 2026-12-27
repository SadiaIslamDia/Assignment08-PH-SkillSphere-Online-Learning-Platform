import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UserAvatar from "@/components/UserAvatar";

export const metadata = {
  title: "My Profile - SkillSphere",
};

export default async function MyProfilePage() {
  // Verify the real session on the server
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/my-profile");
  }

  const { user } = session;

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl border border-orange-100 shadow-sm p-6 sm:p-10 text-center space-y-6">
        <div className="flex justify-center">
          <UserAvatar
            src={user.image}
            alt={user.name || "User"}
            className="w-28 h-28 rounded-full object-cover ring-4 ring-orange-100"
          />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            Student Profile
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {user.name || "Unnamed User"}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">{user.email}</p>
        </div>

        <div className="pt-4 border-t border-orange-50 flex justify-center">
          <Link
            href="/my-profile/update"
            className="btn bg-orange-600 hover:bg-orange-700 text-white border-none rounded-xl px-8"
          >
            Update
          </Link>
        </div>
      </div>
    </section>
  );
}
