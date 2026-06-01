"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Basic fade-in reveal with GSAP
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="pt-24 pb-16 px-4 bg-gray-50 min-h-[90vh] border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-center">
        {/* Left Content Column */}
        <div className="lg:w-1/2 space-y-4">
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm border border-blue-200">
            Hackathon 2026 Registration Open
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
            ACCelerate'26
          </h1>
          <p className="text-xl text-blue-600">
            Building Tomorrow Together
          </p>
          <p className="text-gray-600 text-base">
            ACCelerate'26 is the ultimate student-focused technology and startup event of the year. Join workshops led by industry leaders, network with top mentors, and pitch your ideas to win cash prizes.
          </p>

          <div className="flex gap-4 pt-4">
            <button
              className="bg-blue-600 text-white px-6 py-2 border border-blue-600"
            >
              Get Registered
            </button>
            <button
              className="bg-white text-gray-700 px-6 py-2 border border-gray-300"
            >
              Watch Video
            </button>
          </div>
          
          <div className="pt-4 flex items-center gap-4">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 bg-gray-300 flex items-center justify-center text-xs text-gray-700 border border-gray-400">
                  U{i}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600">Join 5,000+ students already registered</p>
          </div>

          {/* Extra Element: Fake Email Input */}
          <div className="mt-6 flex border border-gray-300">
            <input 
              type="text" 
              placeholder="Enter your email for updates..." 
              className="flex-1 bg-white px-3 py-2 text-sm border-none focus:outline-none"
              disabled
            />
            <button className="bg-gray-800 text-white px-4 py-2 text-sm">
              Subscribe
            </button>
          </div>
        </div>

        {/* Right Media Column - Dashboard Elements for them to play with */}
        <div className="lg:w-1/2 w-full mt-8 lg:mt-0">
          <div className="bg-white p-4 border border-gray-300">
            {/* Dashboard Header */}
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="font-bold text-gray-800">Event Dashboard</h3>
              <div className="flex items-center gap-4">
                {/* Mock Toggle Switch */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Alerts</span>
                  <div className="w-8 h-4 bg-gray-300 border border-gray-400">
                    <div className="w-4 h-4 bg-white border border-gray-400"></div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs">Offline</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Stat Card 1 */}
              <div className="flex-1 bg-blue-50 p-4 border border-blue-200">
                <p className="text-sm text-blue-700 mb-2">Total Prize Pool</p>
                <h4 className="text-2xl font-bold text-blue-900">$50,000</h4>
                <div className="mt-2 w-full bg-blue-200 h-2">
                  <div className="bg-blue-600 h-full w-3/4"></div>
                </div>
                <p className="text-xs text-blue-700 mt-1">75% Funded</p>
              </div>

              {/* Stat Card 2 with Mock Chart */}
              <div className="flex-1 bg-purple-50 p-4 border border-purple-200">
                <p className="text-sm text-purple-700 mb-2">Registrations</p>
                <h4 className="text-2xl font-bold text-purple-900">5,420</h4>
                {/* Mock Bar Chart */}
                <div className="flex items-end gap-1 mt-2 h-8">
                  <div className="w-full bg-purple-300 h-1/3"></div>
                  <div className="w-full bg-purple-400 h-2/3"></div>
                  <div className="w-full bg-purple-500 h-1/2"></div>
                  <div className="w-full bg-purple-600 h-full"></div>
                  <div className="w-full bg-purple-700 h-4/5"></div>
                </div>
              </div>
            </div>
            
            {/* Activity List */}
            <div className="mt-4 border border-gray-200 bg-gray-50 p-4">
              <h4 className="font-bold text-gray-800 text-sm mb-2">Upcoming Schedule</h4>
              <div className="space-y-2">
                {[
                  { title: "Opening Ceremony", time: "10:00 AM", type: "Main Event" },
                  { title: "Intro to React Workshop", time: "11:30 AM", type: "Workshop" },
                  { title: "Team Building Session", time: "01:00 PM", type: "Networking" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 bg-white border border-gray-200">
                    <div>
                      <p className="font-bold text-sm text-gray-800">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.type}</p>
                    </div>
                    <span className="text-xs text-gray-600">{item.time}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 border border-gray-300 bg-gray-100 text-gray-700 text-sm">
                View Full Schedule
              </button>
            </div>
          </div>
          
          {/* Mock Floating Toast Notification - Simplified */}
          <div className="mt-4 bg-white p-3 border border-gray-300 flex items-center gap-2">
            <span className="text-gray-500 font-bold">i</span>
            <div className="text-sm">
              <p className="font-bold text-gray-800">Notification</p>
              <p className="text-gray-600 text-xs">System message placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
