"use client";

import { useEffect, useRef } from "react";


export default function Statistics() {
  const containerRef = useRef<HTMLDivElement>(null);

  
  const stats = [
    { number: "400+", label: "Undergraduate Engineers" },
    { number: "10000", label: "Rupees Prize Pool" },
    { number: "3", label: "Days of Innovation" },
    { number: "1", label: "Impostor Remains" },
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
