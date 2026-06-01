"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Team() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".team-card"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const team = [
    { name: "Alex Rivera", role: "Lead Organizer", initials: "AR" },
    { name: "Emily Watson", role: "Marketing Director", initials: "EW" },
    { name: "Marcus Vance", role: "Tech Lead", initials: "MV" },
    { name: "Jessica Song", role: "Design Director", initials: "JS" },
    { name: "Ryan Cooper", role: "Sponsorship Head", initials: "RC" },
    { name: "Natalie Diaz", role: "Operations Lead", initials: "ND" },
  ];

  return (
    <section
      id="team"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Our Organizing Team
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
            Meet the student organizers who put together FutureForge. Reach out if you have questions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="team-card bg-white p-4 border border-gray-200 rounded text-center shadow-sm"
            >
              {/* Boring, solid gray photo placeholder */}
              <div className="w-full aspect-square bg-gray-300 rounded mb-4 flex items-center justify-center text-gray-500 font-bold text-3xl border border-gray-200">
                {member.initials}
              </div>
              <h3 className="text-sm font-bold text-gray-900 leading-tight">
                {member.name}
              </h3>
              <p className="text-xs text-blue-600 font-semibold mt-1">
                {member.role}
              </p>
              {/* Raw text-based links representing social profiles - UX/UI mistake */}
              <div className="mt-3 flex justify-center gap-2">
                <a
                  href="#contact"
                  className="text-[10px] text-gray-400 hover:text-blue-500 transition-colors underline"
                >
                  LinkedIn
                </a>
                <span className="text-[10px] text-gray-300">|</span>
                <a
                  href="#contact"
                  className="text-[10px] text-gray-400 hover:text-blue-500 transition-colors underline"
                >
                  Twitter
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
