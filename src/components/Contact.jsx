import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaYoutube } from "react-icons/fa6";
import ScrollProgress from "./ScrollProgress";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    message: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("Sending your message...");

    const scriptUrl =
      "https://script.google.com/macros/s/AKfycby76iVMSusEUu53Zgs3Q5duW88tq2cvgIwjMA-bqlFWCXL98E_XcWUJBfU-tcRuCEW3/exec";
    const formDataToSend = new FormData();
    for (const key in formData) {
      formDataToSend.append(key, formData[key]);
    }

    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.result === "success") {
        setResult("Thank you! We'll get back to you within 24 hours");
        setFormData({ name: "", contact: "", email: "", message: "" });
      } else {
        setResult("Oops! Something went wrong. Please try again.");
      }
    } catch (error) {
      setResult("Network error. Please check your connection.");
    } finally {
      setLoading(false);
      setTimeout(() => setResult(""), 6000);
    }
  };

  return (
    <>
      <ScrollProgress />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-linear-to-br from-slate-900 via-indigo-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative max-w-7xl mx-auto text-center"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6">
            Let's Build Something Amazing
            <span className="block text-amber-400 mt-3">Together</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            Have a project in mind? We're just one message away.
          </p>
        </motion.div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 px-6 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact Info Card */}
          <div className="bg-linear-to-br from-slate-900 to-indigo-900 rounded-3xl shadow-2xl p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-4xl font-extrabold mb-8">Get in Touch</h2>
              <p className="text-gray-300 text-lg mb-10">
                We're excited to hear about your project. Drop us a message and
                we'll respond within 24 hours.
              </p>

              <div className="space-y-8 md:space-y-10">
                {/* Phone */}
                <a
                  href="tel:+918187976063"
                  className="flex items-center gap-5 group max-md:flex-col max-md:text-center"
                >
                  <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition">
                    <FaPhoneAlt className="text-2xl text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Call Us</p>
                    <p className="text-xl font-bold group-hover:text-amber-400 transition">
                      +91 81879 76063
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:info.techgraphix3@gmail.com"
                  className="flex items-center gap-5 group max-md:flex-col max-md:text-center"
                >
                  <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition">
                    <FaEnvelope className="text-2xl text-amber-400" />
                  </div>
                  <div className="break-all">
                    <p className="text-sm text-gray-400">Email Us</p>
                    <p className="text-xl font-bold group-hover:text-amber-400 transition">
                      info.techgraphix3@gmail.com
                    </p>
                  </div>
                </a>

                {/* Location */}
                <a
                  href="https://maps.google.com/?q=Gorakhpur,Uttar+Pradesh,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 group max-md:flex-col max-md:text-center"
                >
                  <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition">
                    <FaMapMarkerAlt className="text-2xl text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Visit Us</p>
                    <p className="text-xl font-bold group-hover:text-amber-400 transition leading-snug">
                      Gorakhpur, Uttar Pradesh <br />
                      India 273209
                    </p>
                  </div>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-lg font-semibold mb-6">Follow Us</p>
                <div className="flex gap-6 text-3xl">
                  <a href="#" className="hover:text-amber-400 transition">
                    <FaInstagram />
                  </a>
                  <a href="#" className="hover:text-amber-400 transition">
                    <FaFacebookF />
                  </a>
                  <a href="#" className="hover:text-amber-400 transition">
                    <FaYoutube />
                  </a>
                  <a
                    href="https://wa.me/918187976063"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green-400 transition"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 border border-slate-100">
            <h2 className="text-4xl font-extrabold text-slate-800 mb-4">
              Send Us a Message
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              Fill out the form below and we'll get back to you as soon as
              possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name *"
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition"
                />
                <input
                  type="tel"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Phone Number *"
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition"
                />
              </div>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address *"
                required
                className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project... *"
                rows="6"
                required
                className="w-full px-6 py-4 rounded-2xl border border-slate-300 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 flex items-center justify-center gap-3
                  ${
                    loading
                      ? "bg-slate-400 cursor-not-allowed"
                      : "bg-linear-to-r from-amber-500 to-amber-600 hover:shadow-xl hover:shadow-amber-500/30 transform hover:scale-105 text-slate-900"
                  } text-white`}
              >
                {loading ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>

              {result && (
                <div
                  className={`text-center p-4 rounded-2xl font-medium text-lg flex items-center justify-center gap-3
                    ${
                      result.includes("Thank you") || result.includes("Success")
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                >
                  {result.includes("Thank you") && <FaCheckCircle />}
                  {result}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-white mb-12">
            Find Us Here
          </h2>
          <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113996.62469450945!2d83.32150990205777!3d26.763691325586898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991446a0c332489%3A0x1ff3f97fdcc6bfa2!2sGorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1765035442446!5m2!1sen!2sin"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TechGraphiX Location"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-slate-800 text-4xl md:text-5xl font-extrabold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-slate-700 mb-10">
            Let's turn your vision into reality — faster, better, and more
            beautifully than ever.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://wa.me/918187976063?text=Hi!%20I'm%20interested%20in%20your%20services"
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
};

export default ContactUs;
