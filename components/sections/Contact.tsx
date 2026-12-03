"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, Loader2, ArrowUpRight, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import toast, { Toaster } from "react-hot-toast";
import { openMailer, openPhone } from "@/lib/contact";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData(formRef.current);
      const data = {
        user_name: formData.get("user_name"),
        user_email: formData.get("user_email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
        website_check: formData.get("website_check"),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      toast.success("Message dispatched! I'll get back to you shortly.", {
        duration: 5000,
        position: "bottom-right",
        style: {
          background: "#171719",
          color: "#F6F1E9",
          border: "2px solid #FF6157",
          fontSize: "13px",
          fontFamily: "var(--font-mono)",
        },
      });
      formRef.current.reset();
    } catch (error) {
      console.error("Contact Error:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Could not send message. Please reach out directly via email.";
      toast.error(errorMessage, {
        duration: 5000,
        position: "bottom-right",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-ink text-paper relative overflow-hidden"
    >
      <Toaster />
      <div className="absolute inset-0 halftone-overlay opacity-10 pointer-events-none" />

      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Pitch & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="font-mono text-xs font-bold text-coral uppercase tracking-widest flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-coral rounded-full" />
              SECTION 06 / INITIATE CONTACT
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tighter text-paper leading-[0.95]">
              Let&apos;s engineer something substantial.
            </h2>

            <p className="font-sans text-paper/75 text-base max-w-xl leading-relaxed">
              Open to full-stack engineering roles, contract builds, and technical collaborations. Reach out directly or dispatch a brief below.
            </p>

            {/* Direct Email & Phone Actions (Obfuscated) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openMailer("Portfolio Inquiry")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-coral text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl hover:bg-paper hover:text-ink transition-all shadow-[4px_4px_0px_0px_#2647F1] cursor-pointer"
              >
                <Mail size={16} />
                <span>Direct Email</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => openPhone()}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-paper/10 text-paper font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl border border-paper/25 hover:bg-paper/20 transition-colors cursor-pointer"
              >
                <Phone size={15} />
                <span>Call / WhatsApp</span>
              </button>
            </div>

            {/* Channels Grid */}
            <div className="p-6 bg-paper/5 border border-paper/20 rounded-2xl mt-6">
              <div className="font-mono text-xs text-paper/60 uppercase tracking-wider mb-4">
                Channels &amp; Profiles
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <a
                  href="https://github.com/Deep-Bhanushali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-paper/5 hover:bg-paper/15 border border-paper/15 rounded-lg flex items-center justify-between text-paper transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FaGithub size={14} /> GitHub
                  </span>
                  <span className="text-coral">↗</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/deep-bhanushali-73307a341"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-paper/5 hover:bg-paper/15 border border-paper/15 rounded-lg flex items-center justify-between text-paper transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FaLinkedin size={14} /> LinkedIn
                  </span>
                  <span className="text-coral">↗</span>
                </a>
                <a
                  href="https://leetcode.com/u/DeepBhanushali24/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-paper/5 hover:bg-paper/15 border border-paper/15 rounded-lg flex items-center justify-between text-paper transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <SiLeetcode size={14} /> LeetCode
                  </span>
                  <span className="text-coral">↗</span>
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-paper/5 hover:bg-paper/15 border border-paper/15 rounded-lg flex items-center justify-between text-paper transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={14} /> Resume PDF
                  </span>
                  <span className="text-coral">↗</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Dispatch Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-6"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-paper text-ink rounded-3xl border-2 border-paper p-6 sm:p-8 shadow-[8px_8px_0px_0px_#FF6157] space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b-2 border-ink">
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Send a Message
                </span>
                <span className="font-mono text-[11px] text-emerald-700 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Avg response &lt; 24h
                </span>
              </div>

              {/* Honeypot field */}
              <input
                type="text"
                name="website_check"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 bg-white border-2 border-ink rounded-lg text-sm font-sans text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-ultramarine"
                  />
                </div>
                <div>
                  <label
                    htmlFor="user_email"
                    className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 bg-white border-2 border-ink rounded-lg text-sm font-sans text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-ultramarine"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Full-Stack Engineering Opportunity / Project"
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-ink rounded-lg text-sm font-sans text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-ultramarine"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your team, timeline, or project..."
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-ink rounded-lg text-sm font-sans text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-ultramarine resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-ink text-paper font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl border-2 border-ink hover:bg-ultramarine transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Dispatching...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Dispatch Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
