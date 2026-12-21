// src/components/Header.jsx
import React from "react";

const palettes = [
  { id: "warm", label: "Warm ivory and bronze", color: "#96764a" },
  { id: "forest", label: "Forest, cream and copper", color: "#a36c4c" },
  { id: "slate", label: "Slate and brass", color: "#8a744b" },
];

export default function Header({ theme, onThemeChange }) {
  const sections = [
    { id: "work", label: "Work" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "feedback", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-header bg-gray-900/90 backdrop-blur-md text-white py-3.5 px-4 sticky top-0 z-40 shadow-lg border-b border-gray-800">
      <nav className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Name Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "hero")}
          className="font-playfair text-xl font-bold tracking-wide text-white hover:text-indigo-400 transition-colors"
        >
          Aniket<span className="text-indigo-500">.</span>
        </a>

        <div className="palette-switcher" role="group" aria-label="Color palette">
          <span className="palette-switcher-label">Palette</span>
          {palettes.map((palette) => (
            <button
              key={palette.id}
              type="button"
              className={`palette-swatch${theme === palette.id ? " is-selected" : ""}`}
              style={{ "--swatch-color": palette.color }}
              aria-label={palette.label}
              aria-pressed={theme === palette.id}
              title={palette.label}
              onClick={() => onThemeChange(palette.id)}
            />
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 lg:gap-6 text-sm font-medium">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => handleClick(e, s.id)}
              className="site-nav-link text-gray-300 hover:text-white transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
