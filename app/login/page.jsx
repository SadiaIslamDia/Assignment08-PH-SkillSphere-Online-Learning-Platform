"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getSafeCallbackUrl } from "@/lib/redirect";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEmailLogin(e) {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.signIn.email({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message || "Invalid email or password.");
      return;
    }

    toast.success("Logged in successfully!");
    router.push(callbackUrl);
    router.refresh();
  }

  async function handleGoogleLogin() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: callbackUrl,
    });

    if (error) {
      toast.error(error.message || "Google login failed.");
    }
  }

  const registerHref =
    callbackUrl !== "/"
      ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : "/register";

  return (
    <div className="max-w-md w-full bg-white rounded-2xl border border-orange-100 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">Login to SkillSphere</h1>
        <p className="text-sm text-gray-500">
          Welcome back! Enter your credentials to continue.
        </p>
      </div>

      <form onSubmit={handleEmailLogin} className="space-y-4">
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
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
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
            "Login"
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
        Don&apos;t have an account?{" "}
        <Link
          href={registerHref}
          className="font-semibold text-orange-600 hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <span className="loading loading-spinner loading-lg text-orange-600" />
        }
      >
        <LoginForm />
      </Suspense>
    </section>
  );
}
