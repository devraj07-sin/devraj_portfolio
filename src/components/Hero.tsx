"use client";

import Image from "next/image";
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  Database,
  BrainCircuit,
  BarChart3,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-transparent text-[var(--foreground)] transition-colors duration-300"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(6,182,212,0.10),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(37,99,235,0.10),transparent_30%)]" />

      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(128,128,128,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(128,128,128,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Status */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-[var(--muted)] backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>

            Available for opportunities
          </div>

          {/* Heading */}
          <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Building with
            <span className="block bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Data, AI & Code.
            </span>
          </h1>

          {/* Intro */}
          <div className="mt-7 flex items-center gap-3 text-xl font-medium text-[var(--foreground)] sm:text-2xl">
            <span>Hi, I&apos;m Devraj Singh Chouhan</span>
            <Sparkles className="h-5 w-5 text-cyan-400" />
          </div>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            Data Scientist and AI-focused developer passionate about turning
            data into insights, models into useful products, and ideas into
            modern digital experiences.
          </p>

          {/* Focus Areas */}
          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-4 backdrop-blur-sm transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]">
              <Database className="mb-3 h-5 w-5 text-cyan-400 transition group-hover:scale-110" />

              <p className="text-sm font-semibold text-[var(--foreground)]">
                Data
              </p>

              <p className="mt-1 text-xs text-[var(--muted-dark)]">
                Python • SQL • Power BI
              </p>
            </div>

            <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-4 backdrop-blur-sm transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]">
              <BrainCircuit className="mb-3 h-5 w-5 text-cyan-400 transition group-hover:scale-110" />

              <p className="text-sm font-semibold text-[var(--foreground)]">
                AI / ML
              </p>

              <p className="mt-1 text-xs text-[var(--muted-dark)]">
                ML • NLP • Analytics
              </p>
            </div>

            <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-4 backdrop-blur-sm transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]">
              <BarChart3 className="mb-3 h-5 w-5 text-cyan-400 transition group-hover:scale-110" />

              <p className="text-sm font-semibold text-[var(--foreground)]">
                Products
              </p>

              <p className="mt-1 text-xs text-[var(--muted-dark)]">
                React • Next.js • Streamlit
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-black shadow-lg shadow-cyan-500/10 transition hover:bg-cyan-300 hover:shadow-cyan-500/20"
            >
              Explore My Work

              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="/devrajSingh_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 px-6 py-3.5 font-semibold text-[var(--foreground)] backdrop-blur-sm transition hover:border-cyan-400/40 hover:bg-cyan-400/5"
            >
              <Download size={19} />
              Download Resume
            </a>
          </div>

          {/* Social */}
          <div className="mt-9 flex items-center gap-3">
            <a
              href="https://github.com/devraj07-sin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-3 text-[var(--muted)] transition hover:border-cyan-400/30 hover:bg-cyan-400/5 hover:text-cyan-400"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/devraj-singh-chouhan-2b18b5372"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-3 text-[var(--muted)] transition hover:border-cyan-400/30 hover:bg-cyan-400/5 hover:text-cyan-400"
            >
              <FaLinkedin size={21} />
            </a>

            <a
              href="mailto:devraj07cho@gmail.com"
              aria-label="Email"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-3 text-[var(--muted)] transition hover:border-cyan-400/30 hover:bg-cyan-400/5 hover:text-cyan-400"
            >
              <Mail size={21} />
            </a>

            <span className="ml-2 hidden text-sm text-[var(--muted-dark)] sm:block">
              Let&apos;s build something meaningful.
            </span>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Outer glow */}
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-cyan-500/10 blur-3xl" />

            {/* Rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-5 rounded-full border border-dashed border-cyan-400/20"
            />

            {/* Accent ring */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-cyan-400/50 via-blue-500/20 to-transparent p-[2px]">
              <div className="h-full w-full rounded-full bg-[var(--background)]" />
            </div>

            {/* Profile */}
            <div className="relative overflow-hidden rounded-full">
              <Image
                src="/profile.png"
                alt="Devraj Singh Chouhan"
                width={420}
                height={420}
                priority
                className="h-72 w-72 rounded-full object-cover sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]"
              />

              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 via-transparent to-cyan-400/10" />
            </div>

            {/* Bottom Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-5 py-3 shadow-2xl backdrop-blur-xl"
            >
              <p className="text-xs text-[var(--muted-dark)]">Focus</p>

              <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                Data • AI • Analytics
              </p>
            </motion.div>

            {/* Top Badge */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-4 top-8 rounded-xl border border-cyan-400/20 bg-[var(--surface)]/90 px-4 py-3 shadow-xl backdrop-blur-xl"
            >
              <p className="text-xs text-[var(--muted-dark)]">
                Currently
              </p>

              <p className="mt-1 text-sm font-semibold text-cyan-400">
                Building & Learning
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
