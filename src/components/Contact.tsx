"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("⚠️ Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setStatus("✅ Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("❌ Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-transparent px-6 py-28 text-[var(--foreground)] transition-colors duration-300"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/5 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.025] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Get in touch
          </p>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s <span className="text-cyan-400">Connect</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            Have an opportunity, project idea or just want to say hello?
            Feel free to reach out.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <div
              className="
                relative overflow-hidden rounded-3xl
                border border-[var(--border)]
                bg-[var(--surface)]/60
                p-7
                backdrop-blur-md
                transition-all duration-300
                hover:border-cyan-400/20
                sm:p-8
              "
            >
              {/* Card Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-cyan-400/5 blur-3xl" />

              <div className="relative">
                {/* Intro */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <MessageSquare className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <p className="text-sm text-[var(--muted)]">
                      Start a conversation
                    </p>

                    <h3 className="text-xl font-bold text-[var(--foreground)]">
                      I&apos;d love to hear from you
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Email */}
                  <a
                    href="mailto:devraj07cho@gmail.com"
                    className="
                      group flex items-center justify-between
                      rounded-2xl
                      border border-[var(--border)]
                      bg-[var(--background)]/40
                      p-4
                      transition-all duration-300
                      hover:border-cyan-400/30
                      hover:bg-cyan-400/[0.03]
                    "
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                        <Mail className="h-5 w-5 text-cyan-400" />
                      </div>

                      <div>
                        <p className="text-xs text-[var(--muted)]">Email</p>

                        <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                          devraj07cho@gmail.com
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition group-hover:text-cyan-400" />
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+919664092771"
                    className="
                      group flex items-center justify-between
                      rounded-2xl
                      border border-[var(--border)]
                      bg-[var(--background)]/40
                      p-4
                      transition-all duration-300
                      hover:border-cyan-400/30
                      hover:bg-cyan-400/[0.03]
                    "
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                        <Phone className="h-5 w-5 text-cyan-400" />
                      </div>

                      <div>
                        <p className="text-xs text-[var(--muted)]">Phone</p>

                        <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                          +91 9664092771
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition group-hover:text-cyan-400" />
                  </a>

                  {/* Location */}
                  <div
                    className="
                      flex items-center gap-4
                      rounded-2xl
                      border border-[var(--border)]
                      bg-[var(--background)]/40
                      p-4
                    "
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                      <MapPin className="h-5 w-5 text-cyan-400" />
                    </div>

                    <div>
                      <p className="text-xs text-[var(--muted)]">Location</p>

                      <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                        Udaipur, Rajasthan, India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Small CTA */}
                <div className="mt-7 border-t border-[var(--border)] pt-6">
                  <p className="text-sm leading-6 text-[var(--muted)]">
                    Open to connecting around data analytics, machine
                    learning, AI and software projects.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT - FORM */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="
              relative overflow-hidden rounded-3xl
              border border-[var(--border)]
              bg-[var(--surface)]/60
              p-7
              backdrop-blur-md
              transition-all duration-300
              hover:border-cyan-400/20
              sm:p-8
            "
          >
            {/* Form Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-cyan-400/5 blur-3xl" />

            <div className="relative">
              <div className="mb-7">
                <h3 className="text-2xl font-bold text-[var(--foreground)]">
                  Send me a <span className="text-cyan-400">message</span>
                </h3>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  Fill out the form and I&apos;ll get back to you.
                </p>
              </div>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-[var(--muted)]"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="
                      w-full rounded-xl
                      border border-[var(--border)]
                      bg-[var(--background)]/40
                      px-4 py-3.5
                      text-[var(--foreground)]
                      placeholder:text-[var(--muted-dark)]
                      outline-none
                      transition-all duration-200
                      focus:border-cyan-400/50
                      focus:bg-cyan-400/[0.02]
                      focus:ring-2
                      focus:ring-cyan-400/10
                    "
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[var(--muted)]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="
                      w-full rounded-xl
                      border border-[var(--border)]
                      bg-[var(--background)]/40
                      px-4 py-3.5
                      text-[var(--foreground)]
                      placeholder:text-[var(--muted-dark)]
                      outline-none
                      transition-all duration-200
                      focus:border-cyan-400/50
                      focus:bg-cyan-400/[0.02]
                      focus:ring-2
                      focus:ring-cyan-400/10
                    "
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-[var(--muted)]"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    rows={6}
                    name="message"
                    placeholder="Tell me about your opportunity or project..."
                    value={formData.message}
                    onChange={handleChange}
                    className="
                      w-full resize-none rounded-xl
                      border border-[var(--border)]
                      bg-[var(--background)]/40
                      px-4 py-3.5
                      text-[var(--foreground)]
                      placeholder:text-[var(--muted-dark)]
                      outline-none
                      transition-all duration-200
                      focus:border-cyan-400/50
                      focus:bg-cyan-400/[0.02]
                      focus:ring-2
                      focus:ring-cyan-400/10
                    "
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    group inline-flex w-full
                    items-center justify-center gap-2
                    rounded-xl
                    bg-cyan-400
                    px-6 py-4
                    font-semibold text-black
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-cyan-300
                    hover:shadow-lg
                    hover:shadow-cyan-400/20
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    disabled:hover:translate-y-0
                  "
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message

                      <Send
                        size={18}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

                {/* Status */}
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-xl border px-4 py-3 text-sm ${
                      status.startsWith("✅")
                        ? "border-green-400/20 bg-green-400/5 text-green-400"
                        : status.startsWith("⚠️")
                          ? "border-yellow-400/20 bg-yellow-400/5 text-yellow-400"
                          : "border-red-400/20 bg-red-400/5 text-red-400"
                    }`}
                  >
                    {status}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
