"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers3,
} from "lucide-react";

const skillGroups = [
  {
    title: "Data & Analytics",
    icon: BarChart3,
    skills: [
      { name: "Python", level: "Core" },
      { name: "SQL", level: "Core" },
      { name: "Power BI", level: "Analytics" },
      { name: "Excel", level: "Analytics" },
      { name: "Pandas", level: "Data" },
      { name: "NumPy", level: "Data" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: [
      { name: "Scikit-Learn", level: "ML" },
      { name: "Machine Learning", level: "ML" },
    ],
  },
  {
    title: "Web Development",
    icon: Code2,
    skills: [
      { name: "React", level: "Frontend" },
      { name: "Next.js", level: "Frontend" },
      { name: "TypeScript", level: "Language" },
      { name: "Tailwind CSS", level: "UI" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: GitBranch,
    skills: [
      { name: "Git", level: "Version Control" },
      { name: "GitHub", level: "Version Control" },
      { name: "Firebase", level: "Platform" },
      { name: "Streamlit", level: "Apps" },
    ],
  },
];

const icons = [
  Database,
  BrainCircuit,
  Globe,
  FileSpreadsheet,
  Layers3,
  Code2,
  GitBranch,
  BarChart3,
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-transparent px-6 py-28 text-[var(--foreground)] transition-colors duration-300"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-blue-600/5 blur-[130px]" />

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
            Technical Toolkit
          </p>

          <h2 className="text-4xl font-black tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            Technologies and tools I use to build AI applications,
            dashboards, machine learning solutions and modern web apps.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-cyan-400" />
        </motion.div>

        {/* Skill Groups */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: groupIndex * 0.08,
                }}
                className="
                  group rounded-3xl
                  border border-[var(--border)]
                  bg-[var(--surface)]/60
                  p-6
                  backdrop-blur-md
                  transition-all duration-300
                  hover:border-cyan-400/20
                  hover:bg-cyan-400/[0.02]
                  sm:p-7
                "
              >
                {/* Group Header */}
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <GroupIcon className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[var(--foreground)]">
                      {group.title}
                    </h3>

                    <p className="mt-1 text-xs text-[var(--muted-dark)]">
                      {group.skills.length} technologies
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {group.skills.map((skill, skillIndex) => {
                    const SkillIcon =
                      icons[(groupIndex * 2 + skillIndex) % icons.length];

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.02 }}
                        className="
                          flex items-center justify-between
                          rounded-xl
                          border border-[var(--border)]
                          bg-[var(--background)]/30
                          px-4 py-3
                          transition-all duration-300
                          hover:border-cyan-400/30
                          hover:bg-cyan-400/[0.04]
                        "
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <SkillIcon className="h-4 w-4 shrink-0 text-cyan-400" />

                          <span className="truncate text-sm font-medium text-[var(--foreground)]">
                            {skill.name}
                          </span>
                        </div>

                        <span className="ml-2 hidden shrink-0 rounded-full border border-[var(--border)] px-2 py-1 text-[10px] text-[var(--muted-dark)] sm:block">
                          {skill.level}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Tech Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="
            mt-8
            rounded-2xl
            border border-cyan-400/10
            bg-cyan-400/[0.025]
            px-6 py-5
            text-center
            backdrop-blur-sm
          "
        >
          <p className="text-sm text-[var(--muted)]">
            From{" "}
            <span className="font-medium text-[var(--foreground)]">
              data analysis
            </span>{" "}
            to{" "}
            <span className="font-medium text-[var(--foreground)]">
              machine learning
            </span>{" "}
            to{" "}
            <span className="font-medium text-[var(--foreground)]">
              modern web applications
            </span>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}