"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, BookOpen, Cpu, Presentation, Compass, Award } from "lucide-react";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Basic GSAP ScrollTrigger animation - fades up the entire section container roughly
    const element = sectionRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".feature-card-wrapper"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const features = [
    {
      icon: Users,
      title: "1-on-1 Mentorship",
      desc: "Connect directly with experienced professionals from top tech companies who will guide your team. Get insights on design, tech stack, and pitching.",
    },
    {
      icon: BookOpen,
      title: "Interactive Workshops",
      desc: "Learn new skills on React, Next.js, UI design, Product Management, and Web3 from developers who build them daily. Short but useful sessions.", // shorter desc
    },
    {
      icon: Cpu,
      title: "24-Hour Hackathon",
      desc: "Build an MVP in a race against time. Validate your project idea, develop a working prototype, and show it to judges. Food and coffee provided for all active hackers.",
    },
    {
      icon: Presentation,
      title: "Pitch to Real VCs",
      desc: "Present your solution on the big stage. We have invited angel investors, venture capitalists, and incubator managers looking for the next big thing.",
    },
    {
      icon: Compass,
      title: "Peer Networking",
      desc: "Meet co-founders and team members. Expand your professional network.", // very short desc
    },
    {
      icon: Award,
      title: "Cash Prizes",
      desc: "Win from a pool of $10,000 for top performing teams, along with free cloud credits, startup incubator slots, certificates, and cool gadgets.",
    },
  ];

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Inconsistent top spacing, sub-optimal title alignment */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Event Features
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-xl mx-auto">
            Explore what FutureForge offers to help you grow your ideas, learn new skills, and connect with people.
          </p>
        </div>

        <div className="feature-card-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-gray-50 rounded border border-gray-200 shadow-sm hover:shadow hover:border-blue-500 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-start"
              >
                {/* Standard Blue Icon Badge */}
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feat.title}
                </h3>
                {/* Card description height varies, creating uneven visual flow */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feat.desc}
                </p>
                <div className="mt-4">
                  <a
                    href="#contact"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Read more &rarr;
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
