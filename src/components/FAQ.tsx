"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FAQ() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track open states for each item individually
  // UX Flaw: Opening one item does NOT auto-close the others, allowing a very cluttered layout
  const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({
    0: false,
    1: false,
    2: false,
    3: false,
  });

  const toggleItem = (index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".faq-item"),
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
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

  const faqs = [
    {
      q: "Who is eligible to participate in FutureForge?",
      a: "Any student currently enrolled in a high school, undergraduate, or graduate program is eligible. We also accept recent graduates within 6 months of graduation.",
    },
    {
      q: "Do I need to have a pre-formed team to register?",
      a: "Teams must be between 2 and 4 members. If you register individually, we will have a dedicated team-formation session right before the event starts to help you find members.",
    },
    {
      q: "What if I do not have programming experience?",
      a: "No coding experience is required! We highly encourage designers, marketers, and business builders to join. A successful startup project needs balanced skillsets.",
    },
    {
      q: "Are the tickets refundable if I cannot attend?",
      a: "The Basic pass is free. The Pro and Enterprise passes are non-refundable but can be transferred to other student teams up to 48 hours before the event starts.",
    },
  ];

  return (
    <section
      id="faq"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Got questions? We have got answers. If you do not find what you are looking for, contact us below.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openItems[idx];
            return (
              <div
                key={idx}
                className="faq-item border border-gray-200 rounded overflow-hidden"
              >
                {/* Accordion header - small font, tight spacing, standard gray bg */}
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 flex justify-between items-center transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-gray-900 pr-4">
                    {faq.q}
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {isOpen ? "\u2212" : "\u002b"}
                  </span>
                </button>

                {/* Answer box - snaps open instantly without smooth transition animation, which feels jarring */}
                {isOpen && (
                  <div className="px-4 py-3 bg-white border-t border-gray-200">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
