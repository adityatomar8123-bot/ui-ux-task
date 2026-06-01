"use client";

import { useEffect, useRef } from "react";
import { Users, BookOpen, Cpu, Presentation, Compass, Award } from "lucide-react";


export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  
  const features = [
    {
      icon: Users,
      title: "Prompt Engineering",
      desc: "Master the language of AI. Learn how Large Language Models interpret instructions, build chain-of-thought workflows — then put it all to the test in the Rapid Prompting Battle. Structured thinking rewarded, not luck.",
    },
    {
      icon: Presentation,
      title: "UI/UX & RAG",
      desc: "Morning: Interface thinking, Jakob Nielsen's 10 heuristics. Afternoon: RAG pipelines and real AI system design, finishing with the Reskin Roulette UI challenge.",
    },
    {
      icon: Award,
      title: "Hackathon & Finale",
      desc: "The pressure-cooker finale. A full Hackathon building sponsor-integrated AI prototypes, live judging, open networking, prizes, and certificates.",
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
            Explore what ACCelerate'26 offers to help you grow your ideas, learn new skills, and connect with people.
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
