"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
const [isOpen, setIsOpen] = useState(false);
const [activeSection, setActiveSection] = useState("home");

const navItems = [
{ name: "Home", href: "#home" },
{ name: "About", href: "#about" },
{ name: "Skills", href: "#skills" },
{ name: "Experience", href: "#experience" },
{ name: "Projects", href: "#projects" },
{ name: "Achievements", href: "#achievements" },
{ name: "Blogs", href: "#blogs" },
{ name: "Books", href: "#books" },
{ name: "Contact", href: "#contact" },
];

useEffect(() => {
const handleScroll = () => {
const sections = [
"home",
"about",
"skills",
"experience",
"projects",
"achievements",
"blogs",
"books",
"contact",
];

  let current = "home";

  sections.forEach((section) => {
    const element = document.getElementById(section);

    if (element) {
      const top = element.offsetTop - 150;

      if (window.scrollY >= top) {
        current = section;
      }
    }
  });

  setActiveSection(current);
};

window.addEventListener("scroll", handleScroll);

return () => {
  window.removeEventListener("scroll", handleScroll);
};

}, []);

return ( <nav className="fixed top-0 left-0 w-full z-50 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-color)]">

  <div className="max-w-7xl mx-auto px-6 lg:px-8">

    <div className="flex items-center justify-between h-20">

      {/* Logo */}

      <a
        href="#home"
        className="
        relative
        flex
        items-center
        justify-center
        w-12
        h-12
        rounded-full
        bg-gradient-to-r
        from-cyan-400
        to-blue-500
        shadow-[0_0_25px_rgba(34,211,238,0.5)]
        hover:scale-110
        transition-all
        duration-300
        "
      >
        <div className="absolute inset-0 rounded-full animate-pulse bg-cyan-400/20"></div>

        <span className="relative text-[#050816] text-xl font-bold">
          B
        </span>
      </a>

      {/* Desktop Menu */}

      <ul className="hidden lg:flex gap-8 items-center">

        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className={`
            relative
            transition-all
            duration-300
            ${
              activeSection === item.href.replace("#", "")
                ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                : "text-[var(--text-muted)] hover:text-cyan-400"
            }
            `}
          >
            {item.name}

            <span
              className={`
              absolute
              left-0
              -bottom-2
              h-[2px]
              bg-cyan-400
              transition-all
              duration-300
              ${
                activeSection === item.href.replace("#", "")
                  ? "w-full"
                  : "w-0"
              }
              `}
            />
          </a>
        ))}

      </ul>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <div className="hidden lg:block">
          <ThemeToggle />
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-[var(--text-primary)]"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

    </div>

  </div>

  {/* Mobile Menu */}

  {isOpen && (

    <div className="lg:hidden bg-[var(--bg-primary)] border-t border-[var(--border-color)]">

      <div className="flex flex-col items-center py-6 gap-6">
        <ThemeToggle />
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className={`
            transition
            text-[var(--text-primary)]
            ${
              activeSection === item.href.replace("#", "")
                ? "text-cyan-400"
                : ""
            }
            `}
          >
            {item.name}
          </a>
        ))}
      </div>

    </div>

  )}

</nav>

);
}
