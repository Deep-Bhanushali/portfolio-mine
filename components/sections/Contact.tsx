"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, Send, Loader2, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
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
          background: "#18181b",
          color: "#fff",
          border: "1px solid #27272a",
          fontSize: "13px",
        },
      });
      formRef.current.reset();
    } catch (error) {
      console.error("Contact Error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Could not send message. Please reach out directly via email.";
      toast.error(errorMessage, {
        duration: 5000,
        position: "bottom-right",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-zinc-200/80 dark:border-[#263044]">
      <Toaster />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="06 // CONTACT"
          title="Start a Conversation"
          subtitle="Whether you have an engineering role, contract project, or technical question, feel free to reach out."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Side: Contact Channels (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Quick Status Card */}
            <div className="card-modern rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>AVAILABILITY</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-2">
                Open for New Opportunities
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-slate-300 leading-relaxed">
                Currently available for full-time engineering roles, high-impact contract work, and AI system integration.
              </p>
              <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-[#263044] text-xs font-mono text-zinc-400 dark:text-slate-400">
                Response time: &lt; 24 hours
              </div>
            </div>

            {/* Direct Channels */}
            <div className="card-modern rounded-2xl p-6 space-y-3">
              {/* Email */}
              <button
                type="button"
                onClick={() => openMailer()}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/60 dark:border-[#2a364d] hover:border-zinc-300 dark:hover:border-slate-500 transition-colors group/email text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-sky-300 flex items-center justify-center shrink-0 group-hover/email:bg-blue-600 group-hover/email:text-white transition-colors">
                    <Mail size={15} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-zinc-400 dark:text-slate-400 uppercase">Email</div>
                    <div className="text-xs font-mono font-medium text-zinc-800 dark:text-white truncate">
                      bhanu••••••@gmail.com
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-blue-600 dark:text-sky-400 group-hover/email:underline flex items-center gap-1">
                  Open Mailer <ArrowUpRight size={13} />
                </span>
              </button>

              {/* Phone */}
              <button
                type="button"
                onClick={() => openPhone()}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/60 dark:border-[#2a364d] hover:border-zinc-300 dark:hover:border-slate-500 transition-colors group/phone text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 group-hover/phone:bg-emerald-600 group-hover/phone:text-white transition-colors">
                    <Phone size={15} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 dark:text-slate-400 uppercase">Direct</div>
                    <div className="text-xs font-mono font-medium text-zinc-800 dark:text-white">
                      +91 935•••••291
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 group-hover/phone:underline flex items-center gap-1">
                  Call <ArrowUpRight size={13} />
                </span>
              </button>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/deep-bhanushali-73307a341"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/60 dark:border-[#2a364d] hover:border-zinc-300 dark:hover:border-slate-500 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-[#151b28] text-zinc-700 dark:text-slate-300 flex items-center justify-center shrink-0 border border-transparent dark:border-[#263044]">
                    <FaLinkedin size={15} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 dark:text-slate-400 uppercase">LinkedIn</div>
                    <div className="text-xs font-mono font-medium text-zinc-800 dark:text-white">
                      Deep Bhanushali
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-zinc-400 dark:text-slate-400" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Deep-Bhanushali"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/60 dark:border-[#2a364d] hover:border-zinc-300 dark:hover:border-slate-500 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-[#151b28] text-zinc-700 dark:text-slate-300 flex items-center justify-center shrink-0 border border-transparent dark:border-[#263044]">
                    <FaGithub size={15} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 dark:text-slate-400 uppercase">GitHub</div>
                    <div className="text-xs font-mono font-medium text-zinc-800 dark:text-white">
                      Deep-Bhanushali
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-zinc-400 dark:text-slate-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Modern Minimalist Form (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 card-modern rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-100 dark:border-[#263044]">
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Send a Direct Message
              </h3>
              <span className="text-xs font-mono text-zinc-400 dark:text-slate-400">
                Encrypted & Delivered to Inbox
              </span>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-500 dark:text-slate-300">
                    YOUR NAME <span className="text-blue-500 dark:text-sky-400">*</span>
                  </label>
                  <input
                    required
                    name="user_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/90 dark:border-[#2a364d] text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-slate-400 focus:outline-none focus:border-zinc-900 dark:focus:border-sky-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-500 dark:text-slate-300">
                    EMAIL ADDRESS <span className="text-blue-500 dark:text-sky-400">*</span>
                  </label>
                  <input
                    required
                    name="user_email"
                    type="email"
                    autoComplete="email"
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/90 dark:border-[#2a364d] text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-slate-400 focus:outline-none focus:border-zinc-900 dark:focus:border-sky-400 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-500 dark:text-slate-300">
                  SUBJECT
                </label>
                <input
                  name="subject"
                  type="text"
                  placeholder="Software Engineering Role / Project Inquiry"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/90 dark:border-[#2a364d] text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-slate-400 focus:outline-none focus:border-zinc-900 dark:focus:border-sky-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-500 dark:text-slate-300">
                  MESSAGE <span className="text-blue-500 dark:text-sky-400">*</span>
                </label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Details regarding your team, timelines, or technical requirements..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/90 dark:border-[#2a364d] text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-slate-400 focus:outline-none focus:border-zinc-900 dark:focus:border-sky-400 transition-colors resize-none"
                />
              </div>

              {/* Anti-bot honeypot field - hidden from human users */}
              <div
                className="opacity-0 absolute -z-10 h-0 w-0 overflow-hidden pointer-events-none"
                aria-hidden="true"
                tabIndex={-1}
              >
                <input
                  type="text"
                  name="website_check"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isSubmitting}
                  className="w-full py-3"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
