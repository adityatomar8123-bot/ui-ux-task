"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-blue-600 tracking-tight" style={{ fontFamily: "sans-serif" }}>
              FutureForge
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 items-center">
            <a href="#hero" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Home
            </a>
            <a href="#features" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Features
            </a>
            <a href="#statistics" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Stats
            </a>
            <a href="#services" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Services
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Testimonials
            </a>
            <a href="#team" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Team
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Pricing
            </a>
            <a href="#blog" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Blog
            </a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              FAQ
            </a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
              Contact
            </a>
            <button
              onClick={() => alert("Registration form not implemented!")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm font-semibold rounded shadow transition-all duration-150 active:scale-95"
            >
              Register Now
            </button>
          </div>

          {/* Mobile hamburger button - intentionally small/hard to tap */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-700 p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Intentionally abrupt (no transitions), small text size, small padding, poor touch targets */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#hero"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Features
            </a>
            <a
              href="#statistics"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Stats
            </a>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Services
            </a>
            <a
              href="#testimonials"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Testimonials
            </a>
            <a
              href="#team"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Team
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Pricing
            </a>
            <a
              href="#blog"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Blog
            </a>
            <a
              href="#faq"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-1 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
            >
              Contact
            </a>
            <div className="pt-2 px-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  alert("Registration form not implemented!");
                }}
                className="w-full text-center bg-blue-600 text-white py-1.5 rounded text-xs font-semibold"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
