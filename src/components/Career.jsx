import React from "react";
import {
  FaLaptopCode,
  FaServer,
  FaInstagram,
  FaBullhorn,
  FaVideo,
  FaPencilAlt,
  FaPalette,
  FaCheckCircle,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";
import { motion } from "framer-motion";
import ScrollProgress from "./ScrollProgress";

const jobs = [
  {
    title: "Frontend Developer",
    icon: <FaLaptopCode />,
    type: "Full-Time",
    location: "Remote / Gorakhpur",
    salary: "₹4–8 LPA",
    skills: [
      "React.js / Next.js",
      "Tailwind CSS",
      "TypeScript",
      "GSAP / Framer Motion",
      "Responsive Design",
      "Figma to Code",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Backend Developer",
    icon: <FaServer />,
    type: "Full-Time",
    location: "Remote / Gorakhpur",
    salary: "₹5–10 LPA",
    skills: [
      "Node.js / Express",
      "MongoDB / Firebase",
      "REST APIs",
      "Authentication (JWT)",
      "Git & GitHub",
      "Deployment (Vercel/Netlify)",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Social Media Manager",
    icon: <FaInstagram />,
    type: "Full-Time / Part-Time",
    location: "Remote",
    salary: "₹3–6 LPA",
    skills: [
      "Instagram & Facebook Growth",
      "Content Calendar",
      "Reels & Stories",
      "Canva / CapCut",
      "Analytics & Reporting",
      "Trend Research",
    ],
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Sales Executive",
    icon: <FaBullhorn />,
    type: "Full-Time",
    location: "Gorakhpur Office",
    salary: "₹3–7 LPA + Incentives",
    skills: [
      "Client Communication",
      "Lead Generation",
      "Cold Calling & Follow-ups",
      "Negotiation Skills",
      "CRM Tools",
      "Confident Personality",
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Video Creator & Editor",
    icon: <FaVideo />,
    type: "Full-Time / Freelance",
    location: "Remote",
    salary: "₹3–6 LPA",
    skills: [
      "Video Shooting",
      "Adobe Premiere Pro",
      "CapCut / Final Cut",
      "Reels & YouTube Shorts",
      "Color Grading",
      "Motion Graphics",
    ],
    color: "from-teal-500 to-emerald-500",
  },
  // {
  //   title: "Post Designer (Reels & Stories)",
  //   icon: <FaPencilAlt />,
  //   type: "Full-Time / Part-Time",
  //   location: "Remote",
  //   salary: "₹2.5–5 LPA",
  //   skills: ["Canva Pro", "Instagram Reels Design", "Typography & Trends", "Brand Consistency", "Fast Turnaround", "Creative Thinking"],
  //   color: "from-indigo-500 to-purple-500",
  // },
  {
    title: "Graphic Designer",
    icon: <FaPalette />,
    type: "Full-Time",
    location: "Remote / Gorakhpur",
    salary: "₹3–7 LPA",
    skills: [
      "Adobe Photoshop",
      "Illustrator",
      "Figma",
      "Logo & Branding",
      "Social Media Posts",
      "Print Design",
    ],
    color: "from-amber-500 to-orange-500",
  },
];

export default function Career() {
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
            Join Our Team
            <span className="block text-amber-400 mt-3">
              Build the Future of Digital
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
          >
            We're a fast-growing digital agency looking for passionate,
            creative, and skilled individuals to join TechGraphiX.
          </motion.p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-12">
            Why Join TechGraphiX?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Creative Freedom",
                desc: "Work on exciting projects with top brands",
              },
              {
                title: "Growth Opportunities",
                desc: "Learn, upskill, and grow fast",
              },
              {
                title: "Fun & Supportive Team",
                desc: "Collaborative culture with regular team events",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 bg-linear-to-br from-slate-50 to-gray-50 rounded-3xl shadow-lg"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-amber-500 rounded-full flex items-center justify-center text-white text-3xl">
                  <FaCheckCircle />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-6 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-16">
            Open Positions
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {jobs.map((job, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-100"
              >
                <div className={`h-2 bg-linear-to-r ${job.color}`} />
                <div className="p-8">
                  <div className="w-16 h-16 mb-6 rounded-2xl bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-3xl shadow-lg">
                    {job.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-800 mb-2">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-sm text-slate-600 mb-6">
                    <span className="px-4 py-2 bg-slate-100 rounded-full">
                      {job.type}
                    </span>
                    <span className="px-4 py-2 bg-slate-100 rounded-full">
                      {job.location}
                    </span>
                    <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-full font-bold">
                      {job.salary}
                    </span>
                  </div>

                  <div className="space-y-3 mb-8">
                    {job.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 text-slate-700"
                      >
                        <FaCheckCircle className="text-amber-500 text-sm" />
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://forms.gle/your-google-form-link-here"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-3 py-4 bg-linear-to-r from-amber-500 to-amber-600 text-slate-900 font-bold rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Apply Now <FaArrowRight />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8">
            How to Apply?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Send your resume + portfolio (if applicable) to:
          </p>
          <a
            href="mailto:info.techgraphix3@gmail.com"
            className="inline-block text-xl md:text-2xl font-bold text-amber-400 hover:text-amber-300 transition"
          >
            info.techgraphix3@gmail.com
          </a>
          <p className="mt-8 text-lg text-gray-400">
            Or fill out our quick application form:
          </p>
          <a
            href="https://forms.gle/your-form-link"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 px-12 py-5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xl rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Apply with Google Form <FaArrowRight />
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-slate-800 text-4xl md:text-5xl font-extrabold mb-6">
            Grow With a Winning Team
          </h2>
          <p className="text-slate-700 text-xl mb-10">
            Be part of a company that values creativity, growth, and impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://wa.me/918187976063?text=Hi!%20I'm%20interested%to%join%TechGraphiX"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-xl rounded-full shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
            <a
              href="tel:+918187976063"
              className="px-8 py-4 border-2 text-slate-800 border-amber-400 hover:bg-amber-400 hover:text-slate-900 rounded-full font-bold text-xl transition-all duration-300"
            >
              Call Now: +91 81879 76063
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
