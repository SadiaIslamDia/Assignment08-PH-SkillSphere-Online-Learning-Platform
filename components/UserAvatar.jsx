"use client";

import { useState, useEffect } from "react";

// Reusable avatar using a normal <img> tag with fallback so any user URL works safely
export default function UserAvatar({ src, alt = "User avatar", className = "w-9 h-9 rounded-full object-cover" }) {
  const [imgSrc, setImgSrc] = useState(src || "/default-avatar.svg");

  useEffect(() => {
    setImgSrc(src || "/default-avatar.svg");
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => setImgSrc("/default-avatar.svg")}
    />
  );
}
