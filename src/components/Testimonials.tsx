"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".testimonial-card"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Computer Science Major",
      quote: "FutureForge was an amazing experience! The mentorship was top-notch and helped us build our prototype in just a weekend. Highly recommend!",
      initials: "SJ",
    },
    {
      name: "David Chen",
      role: "Interaction Design Student",
      quote: "The design sprint workshops changed how I look at user flows. We didn't win the cash prize but the connections I made were worth it.",
      initials: "DC",
    },
    {
      name: "Priya Patel",
      role: "MBA Candidate",
      quote: "As a non-technical founder, finding engineers at the networking event was key. We launched our app two months after the hackathon!",
      initials: "PP",
    },
  ];

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            What Participants Say
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
            Read testimonials from students who attended previous iterations and went on to build projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="testimonial-card bg-white p-6 border border-gray-200 rounded shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
            >
              {/* Star Rating Placeholder - Generic */}
              <div className="text-yellow-400 text-xs mb-3">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>

              {/* Text is intentionally small and very light gray, violating WCAG contrast ratios */}
              <p className="text-gray-400 text-xs italic leading-relaxed mb-6">
                &ldquo;{test.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                {/* Standard Circle Letter Avatar */}
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
                  {test.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">
                    {test.name}
                  </h4>
                  <span className="text-[10px] text-gray-500 block">
                    {test.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
