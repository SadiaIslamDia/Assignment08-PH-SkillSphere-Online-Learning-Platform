import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UpdateProfileForm from "@/components/UpdateProfileForm";

export const metadata = {
  title: "Update Information - SkillSphere",
};

export default async function UpdateProfilePage() {
  // Verify the real session on the server
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/my-profile/update");
  }

  return (
    <section className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl border border-orange-100 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">
            Update Information
          </h1>
          <p className="text-sm text-gray-500">
            Change your display name or profile image URL.
          </p>
        </div>

        <UpdateProfileForm
          initialName={session.user.name}
          initialImage={session.user.image}
        />
      </div>
    </section>
  );
}
