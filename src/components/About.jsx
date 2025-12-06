import React from "react";
import { motion } from "framer-motion";
import {
  FaRocket,
  FaLaptopCode,
  FaUsers,
  FaTrophy,
  FaHeart,
  FaLightbulb,
} from "react-icons/fa";
import team1 from "../assets/mayank.jpg";
import team2 from "../assets/shikha.jpg";
import team3 from "../assets/sudeep.jpg";
import bgimage2 from "../assets/bgimage2.png"
import ScrollProgress from "./ScrollProgress";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  const stats = [
    { icon: FaRocket, value: "900+", label: "Projects Delivered" },
    { icon: FaUsers, value: "50+", label: "Happy Clients" },
    { icon: FaTrophy, value: "6+", label: "Years Experience" },
    { icon: FaHeart, value: "100%", label: "Client Satisfaction" },
  ];

  const values = [
    {
      icon: FaLightbulb,
      title: "Innovation First",
      desc: "We push boundaries with cutting-edge designs and modern technologies.",
    },
    {
      icon: FaLaptopCode,
      title: "Result-Driven",
      desc: "Every pixel and line of code is crafted to grow your business.",
    },
    {
      icon: FaUsers,
      title: "Client-Centric",
      desc: "Your vision is our mission. We listen, adapt, and overdeliver.",
    },
  ];

  const team = [
    { name: "Alex Morgan", role: "Founder & Creative Director", img: team1 },
    { name: "Sarah Chen", role: "Lead Developer", img: team2 },
    { name: "Michael Ross", role: "Digital Marketing Head", img: team3 },
  ];

  return (
    <>
    <ScrollProgress />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-linear-to-br from-slate-900 via-indigo-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold mb-6"
          >
            We Don't Just Build Websites —
            <span className="block text-amber-400 mt-3">
              We Build Success Stories
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
          >
            A passionate team of designers, developers, and marketers dedicated
            to transforming your digital presence.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">
              Crafting Digital Excellence <span className="text-amber-500">Since 2025</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Founded with a simple belief:{" "}
              <strong>
                every business deserves a stunning online presence
              </strong>{" "}
              that works as hard as they do.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              From a small studio to a trusted partner for over 900+ brands
              worldwide, we've helped startups launch, local businesses
              dominate, and enterprises scale — all through beautiful design,
              smart development, and strategic marketing.
            </p>
            <div className="mt-10 flex gap-6">
              <div className="text-center">
                <h3 className="text-5xl font-bold text-amber-500">10+</h3>
                <p className="text-slate-600 font-medium">Projects Completed</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl font-bold text-amber-500">8+</h3>
                <p className="text-slate-600 font-medium">Team Members</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl font-bold text-amber-500">2+</h3>
                <p className="text-slate-600 font-medium">Years Strong</p>
              </div>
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
                src={bgimage2}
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

      {/* Core Values */}
      <section className="py-24 px-6 bg-linear-to-b from-slate-50 to-white">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">
            Our Core Values
          </h2>
          <p className="text-xl text-slate-600 mt-4">
            What drives everything we do
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {values.map((value, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-10 text-center shadow-xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 border border-slate-100"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-4xl shadow-lg">
                <value.icon />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {value.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold">Meet The Team</h2>
          <p className="text-xl text-gray-300 mt-4">
            Creative minds behind your success
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {team.map((member, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-md border border-white/20"
            >
              <img
                src={
                  member.img ||
                  `https://images.unsplash.com/photo-15${i}7383189-7f1f8d4e9c6e?ixlib=rb-4.0.3&auto=format&fit=crop&q=80`
                }
                alt={member.name}
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-left">
                <h3 className="text-2xl font-bold">{member.name}</h3>
                <p className="text-amber-400 font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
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
