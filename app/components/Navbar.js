"use client";
import { useState } from "react";

export default function Navbar({ active, setActive }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", key: "dashboard" },
    { name: "Publications", key: "publications" },
  ];

  return (
    <nav className="bg-gray-900/95 backdrop-blur-lg border-b border-cyan-500/20 sticky top-0 z-50 w-full left-0 right-0">
      <div className="w-full px-0">
        <div className="flex justify-between items-center h-16 w-full">
          {/* Logo */}
          <div className="flex items-center space-x-3 pl-4">
            <div className="w-8 h-8 flex items-center justify-center">
              <span className="text-2xl text-cyan-400">🚀</span>
            </div>
            <span
              className="text-xl font-bold text-white"
              style={{ fontFamily: "Pacifico, serif" }}
            >
              Space Biology Engine
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8 pr-4">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setActive(item.key)}
                className={`whitespace-nowrap cursor-pointer px-3 py-2 text-md font-medium transition-colors duration-200 ${
                  active === item.key
                    ? "text-cyan-400 border-b-2 border-cyan-400"
                    : "text-gray-300 hover:text-cyan-400"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden w-8 h-8 flex items-center justify-center text-gray-300 hover:text-cyan-400 pr-4"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="text-2xl">{menuOpen ? "✖" : "☰"}</span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-gray-900/95 border-t border-cyan-500/20 flex flex-col items-start px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setActive(item.key);
                  setMenuOpen(false);
                }}
                className={`w-full text-left px-2 py-2 text-md font-medium rounded-md ${
                  active === item.key
                    ? "text-cyan-400 bg-gray-800"
                    : "text-gray-300 hover:text-cyan-400"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
