import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaEye,
  FaRocket,
  FaLaptop,
  FaBullhorn,
  FaStore,
} from "react-icons/fa";
import { FiArrowRight, FiFilter } from "react-icons/fi";
import ScrollProgress from "./ScrollProgress";
import { useNavigate } from "react-router-dom";

// Sample Portfolio Projects (Replace with your real projects)
const projects = [
  {
    id: 1,
    title: "Luxury Real Estate Platform",
    category: "Web Development",
    industry: "Real Estate",
    desc: "Modern property listing platform with 3D tours & instant booking",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&q=80",
    link: "#",
    tags: ["Next.js", "Tailwind", "GSAP"],
    featured: true,
  },
  {
    id: 2,
    title: "Health & Wellness Brand",
    category: "Branding + E-commerce",
    industry: "Health",
    desc: "Complete brand identity + high-converting Shopify store",
    image:
      "https://images.unsplash.com/photo-1498837167921-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&q=80",
    link: "#",
    tags: ["Shopify", "Figma", "Klaviyo"],
    featured: true,
  },
  {
    id: 3,
    title: "Tech Startup MVP",
    category: "Web App",
    industry: "Technology",
    desc: "SaaS dashboard with real-time analytics & team collaboration",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138ed1cb?ixlib=rb-4.0.3&auto=format&fit=crop&q=80",
    link: "#",
    tags: ["React", "Node.js", "Chart.js"],
  },
  {
    id: 4,
    title: "Restaurant Chain Rebrand",
    category: "Branding + Website",
    industry: "Food & Beverage",
    desc: "Modern brand identity + online ordering system",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&q=80",
    link: "#",
    tags: ["WordPress", "Elementor", "Custom Menu"],
  },
  {
    id: 5,
    title: "Fitness Coach Website",
    category: "Web Development",
    industry: "Fitness",
    desc: "Lead-generating website with booking & payment integration",
    image:
      "https://images.unsplash.com/photo-1517836359373-0184e7c99a4f?ixlib=rb-4.0.3&auto=format&fit=crop&q=80",
    link: "#",
    tags: ["React", "Stripe", "Calendly"],
  },
  {
    id: 6,
    title: "Jewelry E-commerce Store",
    category: "E-commerce",
    industry: "Fashion",
    desc: "Luxury online store with 360° product views",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&q=80",
    link: "#",
    tags: ["Shopify", "3D Models", "Custom Theme"],
    featured: true,
  },
];

const categories = [
  "All",
  "Web Development",
  "E-commerce",
  "Branding",
  "Web App",
];

export default function Portfolio() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(filter));

  return (
    <>
    <ScrollProgress />
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-linear-to-br from-slate-900 via-indigo-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold mb-6"
          >
            Our Work
            <span className="block text-amber-400 mt-3">
              Results That Speak
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
          >
            900+ projects delivered. From startups to enterprises — we build
            digital experiences that grow businesses.
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 px-6 bg-white border-b">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300
                ${
                  filter === cat
                    ? "bg-amber-500 text-slate-900 shadow-xl"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 px-6 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project, i) => (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Overlay on Hover */}
                  <div
                    className={`absolute inset-0 bg-linear-to-br from-amber-600/90 to-indigo-600/90 flex items-center justify-center transition-opacity duration-500
                    ${hoveredId === project.id ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="text-center text-white p-8">
                      <h3 className="text-3xl font-extrabold mb-3">
                        {project.title}
                      </h3>
                      <p className="text-lg mb-6">{project.desc}</p>
                      <div className="flex gap-4 justify-center">
                        <a
                          href={project.link}
                          className="p-4 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition"
                        >
                          <FaExternalLinkAlt size={24} />
                        </a>
                        <a
                          href={project.link}
                          className="p-4 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition"
                        >
                          <FaEye size={24} />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-slate-900 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                      <FaRocket /> Featured
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-8 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-slate-800">
                      {project.title}
                    </h3>
                    <span className="text-amber-600">
                      {project.category.includes("Web") && <FaLaptop />}
                      {project.category.includes("E-commerce") && <FaStore />}
                      {project.category.includes("Branding") && <FaBullhorn />}
                    </span>
                  </div>
                  <p className="text-slate-600 mb-4">{project.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-amber-600 font-bold hover:text-amber-700 transition"
                  >
                    View Project{" "}
                    <FiArrowRight className="group-hover:translate-x-2 transition" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { num: "10+", label: "Projects Delivered" },
            { num: "8+", label: "Industries Served" },
            { num: "4.3/5", label: "Client Rating" },
            { num: "100%", label: "Satisfied Clients" },
          ].map((stat, i) => (
            <div key={i}>
              <h3 className="text-5xl font-extrabold text-amber-400">
                {stat.num}
              </h3>
              <p className="mt-3 text-lg text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-slate-800 text-4xl md:text-5xl font-extrabold mb-6">
            Your Success Story Starts Here
          </h2>
          <p className="text-slate-700 text-xl mb-10 max-w-2xl mx-auto">
            Join 900+ businesses that transformed their digital presence with
            TechGraphiX.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => navigate("/contact")}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xl rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              Start Your Project <FaRocket />
            </button>
            <button
              onClick={() => navigate("/services")}
              className="text-black px-8 py-4 border-2 border-gray-500 backdrop-blur-md hover:bg-gray-700 hover:text-white rounded-full font-bold text-xl transition-all duration-300"
            >
              View Our Services
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
