"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[var(--bg-primary)] py-20 px-4 md:px-8 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)]">
            Get in {" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="text-[var(--text-secondary)] mt-4">
            Let's connect and build something amazing together.
          </p>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mt-5"></div>

        </div>

        {/* Contact Form */}

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[var(--bg-card)] border border-[var(--border-accent)] rounded-3xl p-6 md:p-8 max-w-3xl mx-auto"
        >

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="text-[var(--text-muted)] block mb-2">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                 className="w-full bg-[var(--bg-primary)] border border-[var(--border-accent)] rounded-xl px-4 py-3 text-[var(--text-primary)] outline-none focus:border-cyan-400"
               />
             </div>

             <div>
               <label className="text-[var(--text-muted)] block mb-2">
                 Email
               </label>

               <input
                 type="email"
                 placeholder="Enter your email"
                 value={form.email}
                 onChange={(e) => setForm({ ...form, email: e.target.value })}
                 required
                 className="w-full bg-[var(--bg-primary)] border border-[var(--border-accent)] rounded-xl px-4 py-3 text-[var(--text-primary)] outline-none focus:border-cyan-400"
               />
             </div>

           </div>

           <div className="mt-6">

             <label className="text-[var(--text-muted)] block mb-2">
               Message
             </label>

             <textarea
               rows={6}
               placeholder="Write your message..."
               value={form.message}
               onChange={(e) => setForm({ ...form, message: e.target.value })}
               required
               className="w-full bg-[var(--bg-primary)] border border-[var(--border-accent)] rounded-xl px-4 py-3 text-[var(--text-primary)] outline-none focus:border-cyan-400 resize-none"
            ></textarea>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full md:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="mt-4 text-green-400">Message sent successfully!</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-red-400">Failed to send. Try again later.</p>
          )}

        </motion.form>

        {/* Contact Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 max-w-3xl mx-auto">

          {/* Email */}

          <a
            href="mailto:bhoomikotyan07@gmail.com"
            className="group bg-[var(--bg-card)] rounded-2xl p-4 flex items-center gap-4 border border-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:-translate-y-0.5 hover:scale-[1.01] transition-all duration-300"
          >
            <div className="w-12 h-12 min-w-[48px] rounded-xl bg-white/[0.07] flex items-center justify-center text-[var(--text-primary)] text-2xl border border-[var(--border-color)] group-hover:border-cyan-400/40 transition-all duration-300 group-hover:scale-110">
              <FaEnvelope />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[var(--text-primary)] text-base font-bold whitespace-nowrap">
                Email
              </h3>
              <p className="text-[var(--text-secondary)] text-xs mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                bhoomikotyan07@gmail.com
              </p>
            </div>
          </a>

          {/* GitHub */}

          <a
            href="https://github.com/Bhoomika29012"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[var(--bg-card)] rounded-2xl p-4 flex items-center gap-4 border border-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:-translate-y-0.5 hover:scale-[1.01] transition-all duration-300"
          >
            <div className="w-12 h-12 min-w-[48px] rounded-xl bg-white/[0.07] flex items-center justify-center text-[var(--text-primary)] text-2xl border border-[var(--border-color)] group-hover:border-cyan-400/40 transition-all duration-300 group-hover:scale-110">
              <FaGithub />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[var(--text-primary)] text-base font-bold whitespace-nowrap">
                GitHub
              </h3>
              <p className="text-[var(--text-secondary)] text-xs mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                @Bhoomika29012
              </p>
            </div>
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/bhoomika-k-kotyan-634162293/"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[var(--bg-card)] rounded-2xl p-4 flex items-center gap-4 border border-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:-translate-y-0.5 hover:scale-[1.01] transition-all duration-300"
          >
            <div className="w-12 h-12 min-w-[48px] rounded-xl bg-white/[0.07] flex items-center justify-center text-[var(--text-primary)] text-2xl border border-[var(--border-color)] group-hover:border-cyan-400/40 transition-all duration-300 group-hover:scale-110">
              <FaLinkedin />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[var(--text-primary)] text-base font-bold whitespace-nowrap">
                LinkedIn
              </h3>
              <p className="text-[var(--text-secondary)] text-xs mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                bhoomika-k-kotyan
              </p>
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}