import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/Utilites.js";

function NavBar() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const [isScrolling, setIsScrolling] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolling(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full h-20 z-40 transition-all duration-300 flex items-center",
        isScrolling
          ? "bg-background/80 backdrop-blur-md shadow-xs"
          : ""
      )}
    >
      <div className="container flex items-center justify-between">
        <a
          href="#home"
          className="text-xl font-bold text-primary flex items-center"
        >
          <span className="relative z-10">
            <span className="text-glow text-foreground">Ranim Taieb</span>{" "}
            Portfolio
          </span>
        </a>

        {/* Desktop view */}
        <div className="hidden lg:flex space-x-8 mr-12">
          {navItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className="transition-all duration-300 text-lg font-medium text-foreground/80 hover:text-primary"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile toggle (spaced away from fixed theme toggle) */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={cn(
            "lg:hidden text-foreground z-[60] text-lg mr-12 p-1 font-medium cursor-pointer",
            menuOpen ? "text-primary" : "block"
          )}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile view overlay */}
        {menuOpen && (
          <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-6 lg:hidden">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="text-xl font-semibold text-foreground hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
