"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Award,
  GraduationCap,
} from "lucide-react";

type Certificate = {
  title: string;
  issuer: string;
  description: string;
  file: string;
  icon: React.ReactNode;
};

const certificates: Certificate[] = [
  {
    title: "Data Science Certificate",
    issuer: "Code with Harry",
    description:
      "Certificate for completing the Ultimate Job Ready Data Science Course.",
    file: "/data-science-certificate.pdf",
    icon: <GraduationCap size={25} />,
  },
  {
    title: "Data Analyst Internship Certificate",
    issuer: "Bluestock Fintech",
    description:
      "Certificate of completion for Data Analyst internship experience at Bluestock Fintech.",
    file: "/data-analyst-internship-certificate.pdf",
    icon: <Award size={25} />,
  },

  {
   title: "AI Tool Workshop Certificate",
   issuer: "be10x",
   description:
   "Completed the AI Tools & Claude Workshop by be10x, gaining hands-on skills in AI-powered presentations, data analysis, and coding/debugging using AI tools.",
  file: "/be10x-AI%20tools-certificate.pdf",
  icon: <Award size={25} />,
  },
   ];

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-transparent px-6 py-24 text-[var(--foreground)] transition-colors duration-300 sm:px-10 lg:px-16"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-600/5 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 rounded-full bg-cyan-400/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Credentials
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-cyan-400">Certificates</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--muted)]">
            Certifications and professional learning experiences that support my
               journey in Data Science, Data Analytics, and Artificial Intelligence.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
        </motion.div>

        {/* Certificate Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.button
              key={certificate.title}
              type="button"
              onClick={() => setSelectedCertificate(certificate)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -6 }}
              className="
                group relative overflow-hidden rounded-2xl
                border border-[var(--border)]
                bg-[var(--surface)]/60
                p-7 text-left
                shadow-xl shadow-black/10
                backdrop-blur-md
                transition-all duration-300
                hover:border-cyan-400/40
                hover:bg-cyan-400/[0.025]
                hover:shadow-2xl
                hover:shadow-cyan-500/5
              "
            >
              {/* Top Glow */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Card Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-cyan-400/5 blur-3xl transition-all duration-300 group-hover:bg-cyan-400/10" />

              <div className="relative flex items-start gap-5">
                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 transition-all duration-300 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/15">
                  {certificate.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                    Certificate
                  </p>

                  <h3 className="text-xl font-bold text-[var(--foreground)]">
                    {certificate.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[var(--muted)]">
                    {certificate.issuer}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                    {certificate.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400">
                    Click to View Certificate

                    <ExternalLink
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate PDF Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative flex h-[92vh] w-full max-w-5xl
                flex-col overflow-hidden rounded-2xl
                border border-[var(--border)]
                bg-[var(--background)]
                shadow-2xl shadow-cyan-500/10
              "
            >
              {/* Modal Header */}
              <div
                className="
                  flex shrink-0 items-center justify-between
                  border-b border-[var(--border)]
                  bg-[var(--background)]/95
                  px-4 py-4 backdrop-blur-xl
                  sm:px-6
                "
              >
                <div className="min-w-0 pr-4">
                  <h3 className="truncate text-lg font-bold text-[var(--foreground)] sm:text-xl">
                    {selectedCertificate.title}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {selectedCertificate.issuer}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate"
                  className="
                    flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-lg
                    border border-[var(--border)]
                    bg-[var(--surface)]
                    text-[var(--muted)]
                    transition-all duration-200
                    hover:border-cyan-400/40
                    hover:bg-cyan-400/5
                    hover:text-cyan-400
                  "
                >
                  <X size={20} />
                </button>
              </div>

              {/* PDF Viewer */}
              <div className="min-h-0 flex-1 bg-black/20">
                <iframe
                  src={`${selectedCertificate.file}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                  className="h-full w-full"
                  title={selectedCertificate.title}
                  style={{
                    border: "none",
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
