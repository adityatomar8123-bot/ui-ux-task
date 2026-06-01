"use client";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="space-y-4">
          <span className="text-xl font-bold text-blue-600">FutureForge</span>
          <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
            Building Tomorrow Together. The leading startup conference for student creators and entrepreneurs.
          </p>
        </div>

        {/* Link Columns - Intentionally misaligned and with poor gap configurations */}
        <div>
          <h4 className="text-xs font-bold text-gray-950 uppercase tracking-wider mb-3">
            Quick Links
          </h4>
          <ul className="space-y-1.5">
            <li>
              <a href="#hero" className="text-xs text-gray-500 hover:text-blue-600">
                Home Page
              </a>
            </li>
            <li>
              <a href="#features" className="text-xs text-gray-500 hover:text-blue-600">
                Features List
              </a>
            </li>
            <li>
              <a href="#services" className="text-xs text-gray-500 hover:text-blue-600">
                Our Services
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-gray-950 uppercase tracking-wider mb-3">
            Legal & Policy
          </h4>
          <ul className="space-y-1.5">
            <li>
              <a href="#footer" onClick={() => alert("Terms of Service not found.")} className="text-xs text-gray-500 hover:text-blue-600">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#footer" onClick={() => alert("Privacy Policy not found.")} className="text-xs text-gray-500 hover:text-blue-600">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#footer" onClick={() => alert("Cookie settings not implemented.")} className="text-xs text-gray-500 hover:text-blue-600">
                Cookie Settings
              </a>
            </li>
          </ul>
        </div>

        {/* Social Icons - Intentionally plain text letters in small borders */}
        <div>
          <h4 className="text-xs font-bold text-gray-950 uppercase tracking-wider mb-3">
            Social Media
          </h4>
          <div className="flex gap-2.5">
            <a
              href="#contact"
              className="w-7 h-7 border border-gray-200 hover:border-blue-500 rounded flex items-center justify-center text-[10px] text-gray-500 hover:text-blue-600 font-bold transition-colors"
            >
              FB
            </a>
            <a
              href="#contact"
              className="w-7 h-7 border border-gray-200 hover:border-blue-500 rounded flex items-center justify-center text-[10px] text-gray-500 hover:text-blue-600 font-bold transition-colors"
            >
              TW
            </a>
            <a
              href="#contact"
              className="w-7 h-7 border border-gray-200 hover:border-blue-500 rounded flex items-center justify-center text-[10px] text-gray-500 hover:text-blue-600 font-bold transition-colors"
            >
              IG
            </a>
            <a
              href="#contact"
              className="w-7 h-7 border border-gray-200 hover:border-blue-500 rounded flex items-center justify-center text-[10px] text-gray-500 hover:text-blue-600 font-bold transition-colors"
            >
              LN
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-200 mt-8 pt-6 text-center">
        {/* 
          UX/UI Flaw: The text color is extremely light gray (gray-300) on white background, 
          which severely violates WCAG contrast guidelines and is hard to read.
        */}
        <p className="text-[10px] text-gray-300 font-medium">
          &copy; {new Date().getFullYear()} FutureForge Inc. All rights reserved. Registered student association platform.
        </p>
      </div>
    </footer>
  );
}
