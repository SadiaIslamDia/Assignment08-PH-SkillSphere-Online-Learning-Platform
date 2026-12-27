"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getSafeCallbackUrl } from "@/lib/redirect";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: photoUrl || undefined,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message || "Registration failed. Please try again.");
      return;
    }

    toast.success("Registration successful! Please login.");
    const loginHref =
      callbackUrl !== "/"
        ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
        : "/login";
    router.push(loginHref);
  }

  async function handleGoogleLogin() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: callbackUrl,
    });

    if (error) {
      toast.error(error.message || "Google sign-in failed.");
    }
  }

  const loginHref =
    callbackUrl !== "/"
      ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : "/login";

  return (
    <div className="max-w-md w-full bg-white rounded-2xl border border-orange-100 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">Create an Account</h1>
        <p className="text-sm text-gray-500">
          Join SkillSphere and start learning today.
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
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
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input input-bordered w-full bg-white border-orange-200 focus:border-orange-500 rounded-xl"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Photo URL</label>
          <input
            type="url"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            className="input input-bordered w-full bg-white border-orange-200 focus:border-orange-500 rounded-xl"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="input input-bordered w-full bg-white border-orange-200 focus:border-orange-500 rounded-xl"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn w-full bg-orange-600 hover:bg-orange-700 text-white border-none rounded-xl"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            "Register"
          )}
        </button>
      </form>

      <div className="divider text-xs text-gray-400">OR</div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="btn btn-outline w-full border-orange-200 hover:bg-orange-50 hover:border-orange-300 text-gray-700 rounded-xl"
      >
        Continue with Google
      </button>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className="font-semibold text-orange-600 hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <span className="loading loading-spinner loading-lg text-orange-600" />
        }
      >
        <RegisterForm />
      </Suspense>
    </section>
  );
}
