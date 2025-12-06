import React from "react";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaPaintBrush,
  FaBullhorn,
  FaSearchDollar,
  FaMobileAlt,
  FaVideo,
  FaCheckCircle,
  FaRocket,
  FaCrown,
  FaStar,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import ScrollProgress from "./ScrollProgress";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: FaLaptopCode,
    title: "Website Development",
    desc: "Custom, lightning-fast, fully responsive websites built with React, Next.js, and modern tech stacks.",
    features: [
      "Landing Pages",
      "E-commerce Stores",
      "Web Apps",
      "SEO Optimized",
      "99.9% Uptime",
    ],
    popular: false,
  },
  {
    icon: FaPaintBrush,
    title: "UI/UX & Branding",
    desc: "Stunning designs that convert. From logos to complete brand identity — we make you unforgettable.",
    features: [
      "Logo Design",
      "Brand Guidelines",
      "UI/UX Design",
      "Motion Graphics",
      "Print Materials",
    ],
    popular: false,
  },
  {
    icon: FaBullhorn,
    title: "Digital Marketing",
    desc: "Grow your audience with targeted social media campaigns, SEO, and paid ads that deliver real results.",
    features: [
      "Instagram & Facebook Ads",
      "Google Ads",
      "Content Strategy",
      "Email Marketing",
      "Analytics",
    ],
    popular: true,
  },
  {
    icon: FaSearchDollar,
    title: "SEO Optimization",
    desc: "Rank #1 on Google. Technical SEO, content strategy, and backlink building that drives organic traffic.",
    features: [
      "Keyword Research",
      "On-Page SEO",
      "Technical Audit",
      "Monthly Reports",
      "Local SEO",
    ],
    popular: false,
  },
  {
    icon: FaMobileAlt,
    title: "Mobile App Development",
    desc: "Native & cross-platform apps (iOS & Android) with beautiful UI and seamless performance.",
    features: [
      "React Native",
      "Flutter",
      "App Store Launch",
      "Push Notifications",
      "Maintenance",
    ],
    popular: false,
  },
  {
    icon: FaVideo,
    title: "Video Production",
    desc: "Professional promo videos, reels, and animations that captivate your audience.",
    features: [
      "Reels & TikToks",
      "Brand Videos",
      "Product Shoots",
      "2D/3D Animation",
      "Editing",
    ],
    popular: false,
  },
];

const pricing = [
  {
    name: "Starter",
    price: "₹29,999",
    desc: "Perfect for startups & small businesses",
    features: [
      "5-Page Responsive Website",
      "Basic SEO Setup",
      "Mobile Optimized",
      "Contact Form + WhatsApp",
      "1 Month Support",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "₹79,999",
    desc: "Best for growing brands",
    popular: true,
    features: [
      "10-15 Page Custom Website",
      "Advanced SEO + Speed Optimization",
      "Blog + CMS",
      "Social Media Integration",
      "3 Months Support + Training",
      "Free Domain + Hosting (1 Year)",
    ],
    cta: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For large-scale projects & e-commerce",
    features: [
      "Unlimited Pages + Features",
      "E-commerce / Web App",
      "Custom Design & Development",
      "Payment Gateway Integration",
      "Ongoing Maintenance",
      "Dedicated Project Manager",
    ],
    cta: "Contact Us",
  },
];

export default function Services() {
  const navigate = useNavigate();
  
  return (
    <>
    <ScrollProgress />
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-linear-to-br from-slate-900 via-indigo-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold mb-6"
          >
            Our Services
            <span className="block text-amber-400 mt-3">
              Built to Grow Your Business
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
          >
            From stunning websites to powerful marketing — everything you need
            to dominate online.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
              What We Offer
            </h2>
            <p className="text-xl text-slate-600 mt-4">
              End-to-end digital solutions under one roof
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, i) => (
              <div
                key={i}
                className={`relative group rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500
                  ${
                    service.popular
                      ? "ring-4 ring-amber-400 ring-offset-4"
                      : "border border-slate-200"
                  }`}
              >
                {service.popular && (
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 px-6 py-1 rounded-full text-sm font-bold z-10">
                    Most Popular
                  </div>
                )}

                <div className="p-10 bg-linear-to-br from-slate-50 to-white group-hover:from-amber-50 transition-all">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-4xl shadow-xl">
                    <service.icon />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-center mb-8 leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="space-y-3">
                    {service.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-slate-700"
                      >
                        <FaCheckCircle className="text-amber-500" />
                        <span className="text-sm">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/contact"
                    className="mt-8 w-full inline-flex items-center justify-center gap-2 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-amber-600 hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Get This Service <FiArrowRight />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-600 mt-4">
              Choose the perfect plan for your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {pricing.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-3xl overflow-hidden shadow-2xl ${
                  plan.popular
                    ? "bg-linear-to-br from-amber-500 to-amber-600 text-white scale-105"
                    : "bg-white border-2 border-slate-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-slate-900 text-amber-400 text-center py-2 font-bold">
                    <FaStar className="inline mr-2" /> BEST VALUE{" "}
                    <FaStar className="inline ml-2" />
                  </div>
                )}

                <div className={`p-10 ${plan.popular ? "" : "pt-16"}`}>
                  <h3
                    className={`text-3xl font-extrabold ${
                      plan.popular ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mt-4">
                    <span
                      className={`text-5xl font-extrabold ${
                        plan.popular ? "text-white" : "text-amber-600"
                      }`}
                    >
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-lg opacity-80">/project</span>
                    )}
                  </div>
                  <p
                    className={`mt-4 ${
                      plan.popular ? "text-white/90" : "text-slate-600"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <FaCheckCircle
                          className={`${
                            plan.popular ? "text-white" : "text-amber-500"
                          } mt-1 shrink-0`}
                        />
                        <span
                          className={
                            plan.popular ? "text-white/90" : "text-slate-700"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/contact"
                    className={`mt-10 w-full block text-center py-5 rounded-2xl font-bold text-lg transition-all duration-300
                      ${
                        plan.popular
                          ? "bg-white text-slate-900 hover:bg-gray-100"
                          : "bg-linear-to-r from-amber-500 to-amber-600 text-white hover:shadow-xl hover:scale-105"
                      }`}
                  >
                    {plan.cta}{" "}
                    {plan.popular && <FaCrown className="inline ml-2" />}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-slate-800 text-4xl md:text-5xl font-extrabold mb-6">
            Ready to Level Up Your Business?
          </h2>
          <p className="text-xl text-slate-700 mb-10">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => navigate("/contact")}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xl rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              Start Your Project <FaRocket />
            </button>
            <a
              href="tel:+918187976063"
              className="text-black px-8 py-4 border-2 border-gray-500 backdrop-blur-md hover:bg-gray-700 hover:text-white rounded-full font-bold text-xl transition-all duration-300"
            >
              Call Now: +91 8187976063
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
