"use client";

import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(false);

  // Load saved theme after hydration
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.documentElement.classList.add("light");

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsLight(true);
    }
  }, []);

  // Keep document theme synchronized
  useEffect(() => {
    if (isLight) {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }

    localStorage.setItem("theme", isLight ? "light" : "dark");
  }, [isLight]);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = "home";

      sections.forEach((section) => {
        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= 140) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setIsLight((current) => !current);
  };

  const handleNavClick = (href: string) => {
    setIsOpen(false);

    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? isLight
            ? "bg-white/85 backdrop-blur-xl border-b border-black/10 shadow-lg shadow-black/5"
            : "bg-black/80 backdrop-blur-xl border-b border-cyan-400/10 shadow-lg shadow-cyan-500/5"
          : isLight
            ? "bg-white/70 backdrop-blur-md border-b border-black/10"
            : "bg-black/40 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <button
          onClick={() => handleNavClick("#home")}
          className="group text-2xl font-bold tracking-tight"
        >
          <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors">
            Devraj
          </span>

          <span
            className={`transition-colors ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            .Portfolio
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                      isActive
                        ? "text-cyan-400 bg-cyan-400/10"
                        : isLight
                          ? "text-slate-600 hover:text-cyan-600 hover:bg-slate-100"
                          : "text-gray-300 hover:text-cyan-400 hover:bg-white/5"
                    }`}
                  >
                    {item.name}

                    {isActive && (
                      <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`ml-2 w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
              isLight
                ? "bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-400 hover:text-cyan-600"
                : "bg-white/5 border-white/10 text-gray-300 hover:border-cyan-400/40 hover:text-cyan-400"
            }`}
          >
            {isLight ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
              isLight
                ? "bg-slate-100 border-slate-200 text-slate-700"
                : "bg-white/5 border-white/10 text-gray-300"
            }`}
          >
            {isLight ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
              isLight
                ? "bg-slate-100 border-slate-200 text-slate-700"
                : "bg-white/5 border-white/10 text-gray-300"
            }`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`border-t px-5 py-4 backdrop-blur-xl ${
            isLight
              ? "border-black/10 bg-white/95"
              : "border-white/10 bg-black/95"
          }`}
        >
          <div className="space-y-1">
            {navLinks.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "text-cyan-400 bg-cyan-400/10"
                      : isLight
                        ? "text-slate-600 hover:text-cyan-600 hover:bg-slate-100"
                        : "text-gray-300 hover:text-cyan-400 hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}