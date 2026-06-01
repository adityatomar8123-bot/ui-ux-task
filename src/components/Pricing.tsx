"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, X } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".pricing-card"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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

  const tiers = [
    {
      name: "Basic Hackathon",
      price: "$0",
      period: "per participant",
      description: "Ideal for beginners looking to learn and compete.",
      features: [
        { text: "Access to Hackathon", available: true },
        { text: "General Mentorship", available: true },
        { text: "Certificate of Participation", available: true },
        { text: "Free Food & Swag", available: true },
        { text: "Access to Workshops", available: false },
        { text: "Incubator Fast-Track", available: false },
      ],
      cta: "Register Free",
      popular: false,
    },
    {
      name: "Pro Pass",
      price: "$49",
      period: "per team of 4",
      description: "Best for serious startups aiming to launch a product.",
      features: [
        { text: "Access to Hackathon", available: true },
        { text: "1-on-1 Dedicated Mentor", available: true },
        { text: "Certificate of Participation", available: true },
        { text: "Free Food & Premium Swag", available: true },
        { text: "Access to Workshops", available: true },
        { text: "Incubator Fast-Track", available: false },
      ],
      cta: "Buy Pro Pass",
      popular: true, // UX mistake: Pro is marked popular but visually looks identical
    },
    {
      name: "Enterprise Incubator",
      price: "$199",
      period: "per project/startup",
      description: "For established student projects ready for funding.",
      features: [
        { text: "Access to Hackathon", available: true },
        { text: "VC Review & 1-on-1 Mentor", available: true },
        { text: "Certificate of Participation", available: true },
        { text: "Free Food & Premium Swag", available: true },
        { text: "Access to Workshops", available: true },
        { text: "Incubator Fast-Track", available: true },
      ],
      cta: "Register Startup",
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Ticket Options
          </h2>
          <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
            Choose a ticket that fits your team. Registration covers event access, food, and basic mentoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`pricing-card p-6 rounded border bg-white flex flex-col justify-between shadow-sm relative ${
                tier.popular ? "border-blue-500 shadow-md" : "border-gray-200"
              }`}
            >
              {/* Most popular tag is very small and lacks a prominent, colorful callout - UX/UI issue */}
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {tier.name}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{tier.description}</p>
                <div className="mb-4">
                  <span className="text-3xl font-extrabold text-gray-900">
                    {tier.price}
                  </span>
                  <span className="text-xs text-gray-500 font-medium ml-1">
                    / {tier.period}
                  </span>
                </div>

                <hr className="border-gray-200 mb-4" />

                <ul className="space-y-2 mb-6">
                  {tier.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-center text-xs text-gray-700">
                      {feat.available ? (
                        <Check className="w-3.5 h-3.5 text-blue-600 mr-2 flex-shrink-0" />
                      ) : (
                        <X className="w-3.5 h-3.5 text-gray-300 mr-2 flex-shrink-0" />
                      )}
                      <span className={feat.available ? "" : "text-gray-400 line-through"}>
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => alert(`Redirecting to payment for ${tier.name}`)}
                className={`w-full text-center py-2.5 rounded text-xs font-bold border transition-colors ${
                  tier.popular
                    ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                    : "bg-white hover:bg-gray-100 text-gray-800 border-gray-300"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
