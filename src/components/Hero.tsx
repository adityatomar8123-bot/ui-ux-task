"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  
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
            MISSION LAUNCHES IN: RED crewmate on standby — 0 clicks
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
            ACCelerate'26
          </h1>
          <p className="text-xl text-blue-600">
            Where Innovation Meets the Unknown
          </p>
          <p className="text-gray-600 text-base">
            A three-day flagship technology event by Amity Coding Club — expert-led AI & prompt engineering workshops, UI/UX design, RAG & system architecture, and a high-energy competitive finale.
          </p>

          <div className="flex gap-4 pt-4">
            <button
              className="bg-blue-600 text-white px-6 py-2 border border-blue-600 rounded"
            >
              Get Registered
            </button>
            <button
              className="bg-white text-gray-700 px-6 py-2 border border-gray-300 rounded"
            >
              Watch Video
            </button>
          </div>
          
          <div className="pt-4 flex items-center gap-4">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 bg-gray-300 flex items-center justify-center text-xs text-gray-700 border border-gray-400 rounded-full">
                  U{i}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600">Join 400+ undergraduate engineers already registered</p>
          </div>

          {/* Extra Element: Fake Email Input */}
          <div className="mt-6 flex border border-gray-300 rounded overflow-hidden">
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
          <div className="bg-white p-4 border border-gray-300 rounded shadow-sm">
            {/* Dashboard Header */}
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="font-bold text-gray-800">Event Dashboard</h3>
              <div className="flex items-center gap-4">
                {/* Mock Toggle Switch */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Alerts</span>
                  <div className="w-8 h-4 bg-gray-300 border border-gray-400 rounded-full flex items-center px-1">
                    <div className="w-3 h-3 bg-white border border-gray-400 rounded-full"></div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded">Offline</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Stat Card 1 */}
              <div className="flex-1 bg-blue-50 p-4 border border-blue-200 rounded">
                <p className="text-sm text-blue-700 mb-2">Total Prize Pool</p>
                <h4 className="text-2xl font-bold text-blue-900">10000 rs</h4>
                <div className="mt-2 w-full bg-blue-200 h-2 rounded overflow-hidden">
                  <div className="bg-blue-600 h-full w-3/4"></div>
                </div>
                <p className="text-xs text-blue-700 mt-1">75% Funded</p>
              </div>

              {/* Stat Card 2 with Mock Chart */}
              <div className="flex-1 bg-purple-50 p-4 border border-purple-200 rounded">
                <p className="text-sm text-purple-700 mb-2">Registrations</p>
                <h4 className="text-2xl font-bold text-purple-900">400+</h4>
                {/* Mock Bar Chart */}
                <div className="flex items-end gap-1 mt-2 h-8">
                  <div className="w-full bg-purple-300 h-1/3 rounded-t"></div>
                  <div className="w-full bg-purple-400 h-2/3 rounded-t"></div>
                  <div className="w-full bg-purple-500 h-1/2 rounded-t"></div>
                  <div className="w-full bg-purple-600 h-full rounded-t"></div>
                  <div className="w-full bg-purple-700 h-4/5 rounded-t"></div>
                </div>
              </div>
            </div>
            
            {/* Activity List */}
            <div className="mt-4 border border-gray-200 bg-gray-50 p-4 rounded">
              <h4 className="font-bold text-gray-800 text-sm mb-2">Upcoming Schedule</h4>
              <div className="space-y-2">
                {[
                  { title: "Opening Ceremony", time: "10:00 AM", type: "Main Event" },
                  { title: "Intro to React Workshop", time: "11:30 AM", type: "Workshop" },
                  { title: "Team Building Session", time: "01:00 PM", type: "Networking" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 bg-white border border-gray-200 rounded">
                    <div>
                      <p className="font-bold text-sm text-gray-800">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.type}</p>
                    </div>
                    <span className="text-xs text-gray-600">{item.time}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 border border-gray-300 bg-gray-100 text-gray-700 text-sm rounded">
                View Full Schedule
              </button>
            </div>
          </div>
          
          {/* Mock Floating Toast Notification - Simplified */}
          <div className="mt-4 bg-white p-3 border border-gray-300 flex items-center gap-2 rounded shadow-sm">
            <span className="text-gray-500 font-bold bg-gray-100 rounded-full w-6 h-6 flex items-center justify-center">i</span>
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
