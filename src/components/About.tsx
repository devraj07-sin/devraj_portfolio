"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  BarChart3,
  Code2,
  Database,
  ArrowDown,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-transparent px-6 py-28 text-[var(--foreground)] transition-colors duration-300"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-black tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-cyan-400" />
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/60 p-7 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-cyan-400/20 sm:p-9">
              {/* Focus Header */}
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                  <BrainCircuit className="h-6 w-6 text-cyan-400" />
                </div>

                <div>
                  <p className="text-sm text-[var(--muted-dark)]">
                    My focus
                  </p>

                  <h3 className="text-xl font-bold text-[var(--foreground)]">
                    AI • Data • Development
                  </h3>
                </div>
              </div>

              {/* Main Statement */}
              <h3 className="text-3xl font-bold leading-tight text-[var(--foreground)] sm:text-4xl">
                Turning data and ideas into{" "}
                <span className="text-cyan-400">useful products.</span>
              </h3>

              {/* Description */}
              <div className="mt-7 space-y-5 text-base leading-8 text-[var(--muted)] sm:text-lg">
                <p>
                  I&apos;m Devraj Singh Chouhan, passionate about Artificial
                  Intelligence, Machine Learning, Data Science and Full Stack
                  Development.
                </p>

                <p>
                  I enjoy solving real-world business problems using Python,
                  SQL, Power BI, React and Next.js.
                </p>

                <p>
                  My work focuses on building AI products, dashboards,
                  analytics solutions and modern web applications.
                </p>
              </div>

              {/* Bottom Line */}
              <div className="mt-8 flex items-center gap-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted-dark)]">
                <ArrowDown className="h-4 w-4 text-cyan-400" />

                <span>
                  Explore my skills, projects and experience below.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right - Focus Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {/* AI & Machine Learning */}
            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                <BrainCircuit className="h-5 w-5 text-cyan-400" />
              </div>

              <h4 className="text-lg font-bold text-[var(--foreground)]">
                AI & Machine Learning
              </h4>

              <p className="mt-3 text-sm leading-6 text-[var(--muted-dark)]">
                Building machine learning and NLP solutions for practical
                problems.
              </p>
            </div>

            {/* Data Analytics */}
            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                <BarChart3 className="h-5 w-5 text-cyan-400" />
              </div>

              <h4 className="text-lg font-bold text-[var(--foreground)]">
                Data Analytics
              </h4>

              <p className="mt-3 text-sm leading-6 text-[var(--muted-dark)]">
                Working with data to discover insights and create meaningful
                dashboards.
              </p>
            </div>

            {/* Development */}
            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                <Code2 className="h-5 w-5 text-cyan-400" />
              </div>

              <h4 className="text-lg font-bold text-[var(--foreground)]">
                Development
              </h4>

              <p className="mt-3 text-sm leading-6 text-[var(--muted-dark)]">
                Creating modern applications using React, Next.js and
                Streamlit.
              </p>
            </div>

            {/* Data Stack */}
            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                <Database className="h-5 w-5 text-cyan-400" />
              </div>

              <h4 className="text-lg font-bold text-[var(--foreground)]">
                Data Stack
              </h4>

              <p className="mt-3 text-sm leading-6 text-[var(--muted-dark)]">
                Python, SQL, Pandas, NumPy, Power BI and visualization tools.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
