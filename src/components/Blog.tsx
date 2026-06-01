"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Blog() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".blog-card"),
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

  const articles = [
    {
      title: "How to Pitch Your Startup Idea Successfully",
      desc: "Learn how to structure your slides, define your problem space, and capture investor interest in a 5-minute presentation.",
      date: "May 15, 2026",
      author: "Alex Rivera",
      color: "bg-blue-200",
    },
    {
      title: "UI/UX Best Practices for Fast-Paced Hackathons",
      desc: "Discover why clean hierarchies, simple layouts, and high color contrast can help your project stand out to judges.",
      date: "May 10, 2026",
      author: "Jessica Song",
      color: "bg-indigo-200",
    },
    {
      title: "Choosing the Right Tech Stack for Your Next MVP",
      desc: "A quick guide to selecting high-efficiency frameworks like Next.js, Tailwind, and Supabase for fast prototyping.",
      date: "May 02, 2026",
      author: "Marcus Vance",
      color: "bg-purple-200",
    },
  ];

  return (
    <section
      id="blog"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            From the Blog
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
            Read tips and resources prepared by the organizing committee to help you prepare for the competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <div
              key={idx}
              className="blog-card bg-white rounded border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Outdated, solid colored placeholder container instead of an image */}
                <div className={`w-full h-40 ${article.color} flex items-center justify-center p-4`}>
                  <span className="text-gray-600 font-bold uppercase tracking-wider text-xs">
                    Image Placeholder
                  </span>
                </div>

                <div className="p-5">
                  {/* Low contrast author/date labels */}
                  <span className="text-[10px] text-gray-400 font-medium uppercase block mb-1">
                    By {article.author} &bull; {article.date}
                  </span>

                  {/* UI/UX Mistake: Using serif font for blog title in a sans-serif website */}
                  <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 font-serif hover:text-blue-600 cursor-pointer">
                    {article.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {article.desc}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-0">
                <a
                  href="#contact"
                  className="text-xs font-semibold text-blue-600 hover:underline block"
                >
                  Read entire article &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
