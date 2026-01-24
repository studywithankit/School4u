import React, { useState, useEffect } from "react";
import { Menu, X, Phone, HelpCircle, Globe } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Extra Feature: Change header style on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Standard Group", href: "#" },
    { name: "Special Group", href: "#" },
    { name: "Private Classes", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "All Batches", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Login", href: "#" },
    { name: "日本語", href: "#" },
  ];

  return (
    <header className="w-full font-sans">
      {/* Top Bar: Contact & Info */}
      <div className="bg-white py-4 px-6 md:px-12 flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center">
            <Globe className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            MY JAPANESE <span className="text-cyan-400">ONLINE</span>
          </h1>
        </div>

        {/* Contact Info (Hidden on small mobile) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <div className="flex items-center gap-2 cursor-pointer hover:text-cyan-500 transition-colors">
            <HelpCircle className="text-cyan-400 w-5 h-5" />
            <span>Enquiry</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-cyan-400 w-4 h-4" />
            <span>05017318276</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-cyan-400 w-4 h-4" />
            <span>+81-8037032389</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Navigation Bar */}
      <nav
        className={`
        bg-[#0a0e1f] text-white transition-all duration-300
        ${
          isScrolled
            ? "fixed top-0 left-0 w-full z-50 shadow-lg py-2"
            : "relative py-4"
        }
      `}
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center justify-between gap-1">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium hover:text-cyan-400 transition-colors whitespace-nowrap"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Nav Dropdown */}
          {isMenuOpen && (
            <ul className="md:hidden flex flex-col gap-4 pb-4 animate-in fade-in slide-in-from-top-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="block text-base hover:text-cyan-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              {/* Mobile Contact Info */}
              <div className="pt-4 border-t border-gray-700 flex flex-col gap-3 text-sm">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Phone size={16} /> 05017318276
                </div>
                <div className="flex items-center gap-2 text-cyan-400">
                  <HelpCircle size={16} /> Enquiry
                </div>
              </div>
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
