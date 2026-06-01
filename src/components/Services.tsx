"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Rocket, PenTool, Terminal, Milestone } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".service-card"),
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.15,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  const services = [
    {
      icon: Rocket,
      title: "Startup Incubation",
      desc: "Post-event support including cloud credits, co-working space access, and fast-track interviews for local accelerator programs to build your business.",
    },
    {
      icon: PenTool,
      title: "Prototype Design Sprints",
      desc: "Workshops and 1-on-1 feedback sessions with UI/UX experts to help you wireframe, design and iterate on your software product's interface and user flow.",
    },
    {
      icon: Terminal,
      title: "Technical Consulting",
      desc: "Get code reviews and architecture consulting from senior software developers. Resolve bugs and get database recommendations during the hackathon.",
    },
    {
      icon: Milestone,
      title: "Pitch Deck Guidance",
      desc: "Learn how to structure your slides, define your business model, calculate addressable market size, and deliver a high-impact pitch to investors.",
    },
  ];

  return (
    <section
      id="services"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Simple heading with uneven spacing */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Our Services
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-2xl mx-auto">
            FutureForge offers specialized services to ensure every participant gets technical, visual, and business assistance during the event.
          </p>
        </div>

        {/* 4-column layout that shifts awkwardly on medium viewports */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="service-card bg-white p-5 border border-gray-200 rounded shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="text-blue-600 mb-3">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-950 mb-2">
                    {service.title}
                  </h3>
                  {/* Tight padding makes it look crowded */}
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {service.desc}
                  </p>
                </div>
                {/* Full width button that feels standard and out of place */}
                <button
                  onClick={() => alert(`Details for ${service.title} coming soon!`)}
                  className="w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold py-2 px-4 rounded border border-gray-200 transition-colors"
                >
                  Learn Details
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
