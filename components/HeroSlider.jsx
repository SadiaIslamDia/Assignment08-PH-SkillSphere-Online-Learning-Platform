"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    badge: "SkillSphere Learning",
    title: "Upgrade Your Skills Today 🚀",
    subtitle:
      "Explore practical courses in Web Development, Design, Marketing, and Data Science at your own pace.",
    ctaText: "Explore Courses",
    ctaHref: "/courses",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    badge: "Expert Mentors",
    title: "Learn from Industry Experts",
    subtitle:
      "Follow structured lessons and real-world projects designed by experienced developers, designers, and marketers.",
    ctaText: "Browse All Courses",
    ctaHref: "/courses",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    badge: "Career Ready",
    title: "Build Real Projects Step by Step",
    subtitle:
      "Master in-demand skills with beginner-friendly curricula and clear learning paths.",
    ctaText: "Get Started",
    ctaHref: "/register",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function HeroSlider() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <div className="rounded-3xl overflow-hidden shadow-md border border-orange-100">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          className="h-[380px] sm:h-[440px] lg:h-[480px]"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div
                className="relative w-full h-full bg-cover bg-center flex items-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                {/* Warm dark overlay for readable text */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-900/65 to-orange-950/40" />

                <div className="relative z-10 max-w-2xl px-6 sm:px-12 lg:px-16 space-y-4 text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-orange-600/90 text-xs sm:text-sm font-semibold tracking-wide">
                    {slide.badge}
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={slide.ctaHref}
                      className="btn bg-orange-600 hover:bg-orange-700 text-white border-none rounded-xl px-6"
                    >
                      {slide.ctaText}
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
