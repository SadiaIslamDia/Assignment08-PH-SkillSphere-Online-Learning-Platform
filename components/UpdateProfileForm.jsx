"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function UpdateProfileForm({ initialName, initialImage }) {
  const router = useRouter();
  const [name, setName] = useState(initialName || "");
  const [image, setImage] = useState(initialImage || "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.updateUser({
      name: name.trim(),
      image: image.trim(),
    });

    setLoading(false);

    if (error) {
      toast.error(error.message || "Failed to update profile.");
      return;
    }

    toast.success("Profile updated successfully!");
    router.push("/my-profile");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="input input-bordered w-full bg-white border-orange-200 focus:border-orange-500 rounded-xl"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Image URL</label>
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://example.com/photo.jpg"
          className="input input-bordered w-full bg-white border-orange-200 focus:border-orange-500 rounded-xl"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={loading}
          className="btn flex-1 bg-orange-600 hover:bg-orange-700 text-white border-none rounded-xl"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            "Update Information"
          )}
        </button>
        <Link
          href="/my-profile"
          className="btn btn-outline border-orange-200 text-gray-700 hover:bg-orange-50 rounded-xl"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
