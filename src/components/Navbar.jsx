
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Career", path: "/career" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 
          ${
            scrolled
              ? "bg-white backdrop-blur-xl shadow-lg py-4"
              : "bg-transparent py-6"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4">
            <div className="relative flex items-center">
              <img
                src={logo}
                alt="TechGraphiX Logo"
                className={`transition-all duration-500 object-contain
                  ${
                    scrolled
                      ? "w-12 h-12 opacity-100 scale-100"
                      : "w-0 opacity-0 scale-75"
                  }`}
              />

              <h1
                className={`font-extrabold text-3xl tracking-tight transition-all duration-500
                  ${
                    scrolled ? "text-transparent w-0 opacity-0" : "text-white"
                  }`}
              >
                TechGraphiX
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`relative font-medium text-lg transition-all duration-300
                    ${
                      isActive(link.path)
                        ? "text-amber-600"
                        : scrolled
                        ? "text-slate-700 hover:text-slate-900"
                        : "text-white/90 hover:text-white"
                    }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-amber-500 transition-all duration-500
                      ${
                        isActive(link.path)
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                  />
                </Link>
              </li>
            ))}

            <Link
              to="/contact"
              className={`ml-8 px-7 py-3 rounded-full font-bold text-white shadow-xl transition-all duration-300
                ${
                  scrolled
                    ? "bg-linear-to-r from-amber-500 to-amber-600 hover:shadow-amber-500/50"
                    : "bg-white/20 backdrop-blur-md hover:bg-white/30 border border-white/30"
                } hover:scale-105 flex items-center gap-2`}
            >
              Get Started
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-lg transition-all
              ${scrolled ? "text-slate-800" : "text-white"}`}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Slide In */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-500 lg:hidden
          ${
            open
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transition-transform duration-500 lg:hidden
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-12 h-12" />
            <span className="font-extrabold text-2xl text-slate-800">
              TechGraphiX
            </span>
          </div>
          <button onClick={() => setOpen(false)}>
            <X size={28} className="text-slate-600" />
          </button>
        </div>

        <ul className="p-6 space-y-6">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                onClick={() => setOpen(false)}
                className={`block text-2xl font-medium transition-all
                  ${isActive(link.path) ? "text-amber-600" : "text-slate-700"}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="absolute bottom-10 left-6 right-6">
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block text-center py-5 bg-linear-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-lg rounded-2xl shadow-xl hover:scale-105 transition"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </>
  );
}
