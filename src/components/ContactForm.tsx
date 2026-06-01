"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields!"); // Outdated popup feedback
      return;
    }
    // Simple browser alert message - standard beginner developer UX
    alert(`Success! Message received from: ${formData.name}`);
    setFormData({ name: "", email: "", message: "" });
  };

  useEffect(() => {
    const element = containerRef.current;
    if (element) {
      gsap.fromTo(
        element.querySelectorAll(".form-el"),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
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

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200"
    >
      <div className="max-w-xl mx-auto bg-white p-8 rounded border border-gray-200 shadow-sm">
        <div className="text-center mb-8 form-el">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Get in Touch
          </h2>
          <p className="mt-2 text-xs text-gray-500">
            Have questions about registrations, sponsorships, or mentoring? Send us a message and our team will get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 
            UX/UI Flaw: Missing visual label tags (<label>). 
            Relying solely on placeholders violates accessibility best practices 
            because the labels disappear once a user starts typing.
          */}
          <div className="form-el">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Full Name"
              className="w-full px-4 py-2 border border-gray-300 rounded text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="form-el">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email Address"
              className="w-full px-4 py-2 border border-gray-300 rounded text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="form-el">
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full px-4 py-2 border border-gray-300 rounded text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>

          {/* Huge submit button spanning the entire form container */}
          <div className="form-el">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded text-sm transition-colors shadow-sm active:scale-[0.98]"
            >
              Submit Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
