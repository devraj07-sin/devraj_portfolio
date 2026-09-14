"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    title: "Data Analyst Intern",
    company: "Bluestock Fintech",
    duration: "2026",
    description:
      "Worked on Mutual Fund Analytics Capstone Project involving data ingestion, cleaning, SQL database design, and dashboard development.",
    skills: [
      "Python",
      "Pandas",
      "SQL",
      "Power BI",
      "Data Analysis",
    ],
  },
  {
    title: "Data Science Projects",
    company: "Personal Projects",
    duration: "2025 - 2026",
    description:
      "Built end-to-end data science projects including prediction models, EDA dashboards, and machine learning applications.",
    skills: [
      "Machine Learning",
      "Scikit-learn",
      "Streamlit",
      "EDA",
      "Visualization",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-transparent px-6 py-28 text-[var(--foreground)] transition-colors duration-300"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/5 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Journey
          </p>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            Experience
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            My professional experience and hands-on journey through data,
            analytics and machine learning.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[18px] top-2 hidden h-[calc(100%-8px)] w-px bg-gradient-to-b from-cyan-400/60 via-[var(--border)] to-transparent md:block" />

          <div className="space-y-8">
            {experiences.map((item, index) => (
              <motion.div
                key={`${item.title}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="relative md:pl-14"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-8 hidden h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-[var(--background)] md:flex">
                  <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.7)]" />
                </div>

                {/* Experience Card */}
                <div
                  className="
                    group relative overflow-hidden
                    rounded-3xl
                    border border-[var(--border)]
                    bg-[var(--surface)]/60
                    p-6
                    backdrop-blur-md
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-cyan-400/30
                    hover:bg-cyan-400/[0.025]
                    hover:shadow-2xl
                    hover:shadow-cyan-500/5
                    sm:p-8
                  "
                >
                  {/* Card Glow */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/5 blur-3xl transition-opacity duration-300 group-hover:bg-cyan-400/10" />

                  {/* Header */}
                  <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-4">
                      {/* Icon */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                        <BriefcaseBusiness className="h-5 w-5 text-cyan-400" />
                      </div>

                      <div>
                        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-1 font-medium text-cyan-400">
                          {item.company}
                        </p>
                      </div>
                    </div>

                    {/* Duration */}
                    <div
                      className="
                        inline-flex w-fit items-center gap-2
                        rounded-full
                        border border-[var(--border)]
                        bg-[var(--surface)]
                        px-3 py-2
                        text-sm text-[var(--muted)]
                      "
                    >
                      <CalendarDays className="h-4 w-4 text-cyan-400" />
                      {item.duration}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="relative mt-7 max-w-4xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                    {item.description}
                  </p>

                  {/* Skills */}
                  <div className="relative mt-7 flex flex-wrap gap-2.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="
                          inline-flex items-center gap-1.5
                          rounded-full
                          border border-[var(--border)]
                          bg-[var(--surface)]
                          px-3.5 py-2
                          text-xs font-medium
                          text-[var(--muted)]
                          transition-all duration-200
                          hover:border-cyan-400/30
                          hover:bg-cyan-400/5
                          hover:text-cyan-300
                        "
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
