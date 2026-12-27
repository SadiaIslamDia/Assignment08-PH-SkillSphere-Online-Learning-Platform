"use client";

import toast from "react-hot-toast";

export default function EnrollButton({ title }) {
  return (
    <button
      type="button"
      onClick={() => toast.success(`Successfully enrolled in "${title}"!`)}
      className="btn bg-orange-600 hover:bg-orange-700 text-white border-none rounded-xl px-6"
    >
      Enroll Now
    </button>
  );
}
