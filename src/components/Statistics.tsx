"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Statistics() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".stat-item"),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const stats = [
    { number: "5000+", label: "Attendees Registered" },
    { number: "120+", label: "Startup Projects Built" },
    { number: "40+", label: "Hands-on Workshops" },
    { number: "50+", label: "Expert Tech Mentors" },
  ];

  return (
    <section
      id="statistics"
      ref={containerRef}
      className="py-10 bg-gray-100 border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="stat-item p-4 bg-white rounded border border-gray-200 shadow-sm"
            >
              {/* Plain blue number styling */}
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-600">
                {stat.number}
              </div>
              {/* Very small, light-gray text that fails accessibility/contrast checks */}
              <div className="text-xs text-gray-400 font-medium mt-1 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
