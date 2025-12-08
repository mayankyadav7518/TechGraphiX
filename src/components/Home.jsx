import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import homeVideo from "../assets/video.mp4";
import bgimage from "../assets/bgimage.png";

import {
  FaCheckCircle,
  FaBullhorn,
  FaVideo,
  FaStore,
  FaBuilding,
  FaLaptopCode,
  FaPaintBrush,
  FaSearchDollar,
  FaImages,
  FaArrowRight,
  FaStar,
  FaUtensils,
  FaUserMd,
  FaDumbbell,
  FaRocket,
} from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import ScrollProgress from "./ScrollProgress";
import { FaScissors } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const services = [
    {
      icon: FaLaptopCode,
      title: "Website Development",
      desc: "Custom, responsive, and high-performance websites built with modern frameworks (React, Next.js, etc.)",
    },
    {
      icon: FaPaintBrush,
      title: "UI/UX Design",
      desc: "Beautiful, intuitive designs that convert visitors into loyal customers",
    },
    {
      icon: FaSearchDollar,
      title: "SEO Optimization",
      desc: "Rank higher on Google with proven on-page & technical SEO strategies",
    },
    {
      icon: FaBullhorn,
      title: "Social Media Marketing",
      desc: "Grow your audience with targeted campaigns across Instagram, Facebook & LinkedIn",
    },
    {
      icon: FaImages,
      title: "Content Creation",
      desc: "Engaging posts, reels, and graphics designed to boost engagement",
    },
    {
      icon: FaVideo,
      title: "Photography & Videography",
      desc: "Professional visuals that make your brand stand out",
    },
  ];

  const industries = [
    {
      icon: FaUtensils,
      text: "Restaurants & Cafes",
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: FaUserMd,
      text: "Doctors & Clinics",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: FaDumbbell,
      text: "Gyms & Fitness",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: FaStore,
      text: "Retail & E-commerce",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: FaScissors,
      text: "Salons & Spas",
      color: "from-rose-500 to-pink-600",
    },
    {
      icon: FaBuilding,
      text: "Real Estate",
      color: "from-indigo-500 to-blue-600",
    },
    {
      icon: FaRocket,
      text: "Startups & Tech",
      color: "from-violet-500 to-purple-600",
    },
  ];

  const faqs = [
    {
      question: "What platforms do you specialize in for social media?",
      answer:
        "We manage Instagram, Facebook, LinkedIn, TikTok, and Pinterest with tailored strategies for each platform.",
    },
    {
      question: "How long does it take to build a professional website?",
      answer:
        "Most projects are delivered in 3–6 weeks depending on complexity. We follow a streamlined process with weekly updates.",
    },
    {
      question: "Do you provide ongoing maintenance & support?",
      answer:
        "Yes! All our packages include post-launch support, updates, security monitoring, and performance optimization.",
    },
    {
      question: "Can you help rebrand my business?",
      answer:
        "Absolutely. We offer complete branding packages including logo design, color palette, typography, and brand guidelines.",
    },
  ];

  useEffect(() => {
    const track = document.getElementById("scrollTrack");
    if (!track) return;
    let move = 0;
    const scroll = setInterval(() => {
      move -= 1;
      if (Math.abs(move) >= track.scrollWidth / 3) move = 0;
      track.style.transform = `translateX(${move}px)`;
    }, 30);
    return () => clearInterval(scroll);
  }, []);

  return (
    <>
      <ScrollProgress />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={homeVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Grow Your Business <span className="text-amber-400">Digitally</span>
          </h1>
          <p className="text-xl md:text-2xl mt-6 text-gray-200 font-light max-w-3xl mx-auto">
            We build stunning websites, run powerful marketing campaigns, and
            help brands dominate online.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/contact")}
              className="px-10 py-5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 group"
            >
              Start Your Project{" "}
              <FaArrowRight className="group-hover:translate-x-2 transition" />
            </button>
            <button
              onClick={() => navigate("/portfolio")}
              className="px-10 py-5 border-2 border-white/50 backdrop-blur-md hover:bg-white/10 rounded-full font-semibold transition"
            >
              View Our Work
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <FiChevronDown size={40} className="text-white/70" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-linear-to-br from-slate-50 to-indigo-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
              We Don't Just Build Websites —
              <span className="text-amber-500"> We Build Growth Engines</span>
            </h2>
            <p className="text-lg text-slate-600 mt-6 leading-relaxed">
              A full-service digital agency trusted by 15+ businesses. From
              strategy to execution, we deliver results that matter.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                "50+ 5-Star Reviews",
                "3x Faster Growth",
                "24/7 Support",
                "100% Satisfaction",
              ].map((stat) => (
                <div key={stat} className="flex items-center gap-3">
                  <FaCheckCircle className="text-amber-500" />
                  <span className="font-medium text-slate-700">{stat}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-linear-to-br from-amber-100 to-blue-100 rounded-3xl p-4 shadow-2xl">
              <img
                src={bgimage}
                alt="Our Team Working"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="absolute -bottom-5 -left-6 bg-amber-500 text-slate-900 px-8 py-3 rounded-2xl shadow-2xl font-bold text-xl">
              Trusted by 15+ Brands
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-white">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
            Our Services
          </h2>
          <p className="text-xl text-slate-600 mt-4">
            Everything your business needs to succeed online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-slate-100 overflow-hidden transition-all duration-500 hover:-translate-y-3"
            >
              <div className="p-10 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-4xl shadow-lg group-hover:scale-110 transition">
                  <service.icon />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
              <div className="h-1 bg-linear-to-r from-amber-400 to-amber-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          backgroundImage: `url(${bgimage})`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay with slight blur */}
        <div className="absolute inset-0 bg-[#0f172aCC] backdrop-blur-sm z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-white text-center">
          {[
            { num: "10+", label: "Happy Clients" },
            { num: "8+", label: "Team Experts" },
            { num: "2+", label: "Years Experience" },
            { num: "4.3", label: "Average Rating", icon: FaStar },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="space-y-3"
            >
              <div className="relative inline-flex items-center justify-center">
                <div className="text-3xl md:text-5xl font-extrabold text-amber-400 flex items-center justify-center gap-2 drop-shadow-xl">
                  {stat.icon && (
                    <stat.icon className="text-4xl text-amber-400" />
                  )}
                  {stat.num}
                </div>
                {/* Glow effect behind numbers */}
                <span className="absolute w-24 h-24 md:w-32 md:h-32 bg-amber-400/20 rounded-full -z-10 animate-pulse-slow"></span>
              </div>
              <p className="text-lg font-medium text-white/90">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <style jsx>{`
          .animate-pulse-slow {
            animation: pulse 3s ease-in-out infinite;
          }
          @keyframes pulse {
            0%,
            100% {
              transform: scale(0.95);
              opacity: 0.3;
            }
            50% {
              transform: scale(1.05);
              opacity: 0.5;
            }
          }
        `}</style>
      </section>

      {/* Industries */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
            Industries We Serve
          </h2>
          <p className="text-xl text-slate-600 mt-4">
            Tailored solutions for every business type
          </p>
        </div>

        <div className="overflow-hidden">
          <div id="scrollTrack" className="flex gap-10 py-8">
            {[...industries, ...industries].map((item, i) => (
              <div
                key={i}
                className="shrink-0 w-64 bg-white rounded-3xl shadow-xl p-8 text-center hover:scale-110 transition-transform duration-300"
              >
                <div
                  className={`w-20 h-20 mx-auto rounded-full bg-linear-to-br ${item.color} flex items-center justify-center text-white text-4xl shadow-lg`}
                >
                  <item.icon />
                </div>
                <p className="mt-5 font-bold text-slate-800 text-lg">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-linear-to-r from-slate-900 to-indigo-900 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
            Ready to Take Your Business to the Next Level?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let's discuss your project and create something amazing together.
          </p>
          <button
            onClick={() => navigate("/contact")}
            className="px-12 py-6 bg-amber-500 hover:bg-amber-600 text-slate-900 text-xl font-bold rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Get Started Today
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-slate-200">
                <button
                  onClick={() => toggle(i)}
                  className="w-full py-6 flex justify-between items-center text-left text-lg font-semibold text-slate-800 hover:text-amber-600 transition"
                >
                  {faq.question}
                  <FiChevronDown
                    className={`text-2xl transition-transform ${
                      activeIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === i ? "max-h-96 pb-6" : "max-h-0"
                  }`}
                >
                  <p className="text-slate-600 leading-relaxed pl-1">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      {/* <section className="py-24 px-6 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">
            Let's Build Something Great
          </h2>
          <p className="text-xl text-slate-600 mb-12">
            Tell us about your project. We're excited to help!
          </p>

          <form className="bg-white rounded-3xl shadow-2xl p-10 space-y-6 border border-slate-100">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition"
              required
            />
            <textarea
              rows={5}
              placeholder="Tell us about your project..."
              className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition"
              required
            />
            <button className="w-full py-5 bg-linear-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-xl rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              Send Message
            </button>
          </form>
        </div>
      </section> */}

      <section className="py-24 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-slate-800 text-4xl md:text-5xl font-extrabold mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-slate-700 mb-10 max-w-2xl mx-auto">
            Join 900+ businesses that grew with TechGraphiX. Let's build
            something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => navigate("/contact")}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xl rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Start Your Project
            </button>
            <button
              onClick={() => navigate("/portfolio")}
              className="text-black px-8 py-4 border-2 border-gray-500 backdrop-blur-md hover:bg-gray-700 hover:text-white rounded-full font-bold text-xl transition-all duration-300"
            >
              View Our Work
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
