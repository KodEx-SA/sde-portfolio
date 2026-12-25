"use client"

import { useState } from "react"
import { Briefcase, Calendar, MapPin, ChevronDown } from "lucide-react"

const experiences = [
  {
    title: "Graphic Designer and Content Creator",
    company: "Bossini SA",
    type: "On-site",
    period: "September – October 2026",
    location: "Rustenburg, South Africa",
    current: false,
    description:
      "Supported the brand’s visual content and online marketing, combining creative production with e-commerce administration.",
    highlights: [
      "Created promotional banners and marketing material",
      "Produced photography and edited images using Photoshop and the Adobe suite",
      "Edited video content and managed social media posting",
      "Uploaded and managed Shopify products, including product SEO",
    ],
    stack: ["Photoshop", "Adobe suite", "Photography", "Video editing", "Shopify", "SEO"],
  },
  {
    title: "Frontend Developer and Graphic Designer",
    company: "Maps Media Productions",
    type: "Part-time · Remote",
    period: "November 2025 – September 2026",
    location: "Remote, South Africa",
    current: false,
    description:
      "Collaborated on website and design work, including the Taahirah Modelling Agency website.",
    highlights: [
      "Co-designed the Taahirah Modelling Agency website with the CEO and a co-worker",
      "Built the complete frontend using HTML, CSS and JavaScript; a co-worker developed the backend",
      "Handled most of the project documentation",
      "Delivered the live website to the agency on time",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Graphic design", "Documentation"],
  },
  {
    title: "Software Developer and AI Engineer",
    company: "AI Global Networks",
    type: "Remote",
    period: "July 2025 – May 2026",
    location: "Remote, South Africa",
    current: false,
    description:
      "Worked on the company website, an AI chatbot demonstration and the frontend of a client-facing event platform.",
    highlights: [
      "Designed and built the company landing page using HTML, CSS, Bootstrap and JavaScript",
      "Built a demo chatbot using Groq and Claude APIs to answer questions about services, opening hours and prices",
      "Fixed streaming-response and API bugs and updated chatbot content",
      "Designed and built the full frontend of the Sasbo AI Symposium 2026 platform",
      "Collaborated with a distributed team through GitHub across time zones",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Bootstrap", "Groq API", "Claude API", "GitHub"],
  },
  {
    title: "Junior Software Developer and IT Technician (Intern)",
    company: "Eullafied Tech Solutions",
    type: "One-year on-site internship",
    period: "June 2025 – May 2026",
    location: "Rustenburg, North West, South Africa",
    current: false,
    description:
      "Combined practical IT support at schools around Rustenburg with development work on internal business tools.",
    highlights: [
      "Provided on-site software upgrade and hardware troubleshooting support at schools, working in pairs and teams",
      "Worked on a help desk ticketing prototype built with NestJS and SQLite; it was handed to a mentor while still in progress",
      "Fixed an existing Intern Management System originally built by a former intern",
    ],
    stack: ["NestJS", "SQLite", "IT support", "Hardware troubleshooting"],
  },
]

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 md:px-20 overflow-hidden">

      {/* ======================== Background ======================== */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_50%,rgba(0,229,255,0.03),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ======================== Header ======================== */}
        <div className="flex flex-col gap-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#00e5ff]/30 bg-[#00e5ff]/5 text-[#00e5ff] text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]" />
            [ 03 // experience.log ]
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white font-mono">
            Work <span className="text-[#7df9ff]">Experience</span>
          </h2>
          <div className="w-10 h-0.5 bg-[#00e5ff]/50" />
        </div>

        <p className="text-gray-600 font-mono text-xs mb-10">
          A summary of professional roles and internship experience.
        </p>

        {/* ======================== Timeline ======================== */}
        <div className="relative">
          {/* ======================== Vertical line ======================== */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00e5ff]/40 via-[#00e5ff]/20 to-transparent" />

          <div className="flex flex-col gap-4">
            {experiences.map((exp, i) => {
              const isOpen = expanded === i

              return (
                <div key={i} className="relative pl-10 md:pl-16">
                  {/* ======================== Timeline dot ======================== */}
                  <div className="absolute left-2.5 md:left-4 top-5 flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
                      exp.current
                        ? "bg-[#7df9ff] border-[#7df9ff] shadow-[0_0_8px_rgba(125,249,255,0.6)]"
                        : "bg-transparent border-[#00e5ff]/40"
                    }`} />
                  </div>

                  {/* ======================== Card ======================== */}
                  <div
                    className={`rounded-xl border bg-[#05090f] transition-all duration-300 overflow-hidden ${
                      isOpen ? "border-[#00e5ff]/25" : "border-[#00e5ff]/10 hover:border-[#00e5ff]/20"
                    }`}
                  >
                    {/* ======================== Card header - always visible, clickable ======================== */}
                    <button
                      onClick={() => setExpanded(isOpen ? null : i)}
                      className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 group"
                    >
                      <div className="flex flex-col gap-2 flex-1 min-w-0">
                        {/* ======================== Role + current badge ======================== */}
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className={`font-mono font-bold text-sm md:text-base transition-colors duration-200 ${
                            isOpen ? "text-[#7df9ff]" : "text-white group-hover:text-[#7df9ff]"
                          }`}>
                            {exp.title}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 text-[#00e5ff]">
                              <span className="w-1 h-1 rounded-full bg-[#7df9ff] animate-pulse" />
                              current
                            </span>
                          )}
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-white/8 bg-white/3 text-gray-600">
                            {exp.type}
                          </span>
                        </div>

                        {/* ======================== Company + meta ======================== */}
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-gray-600">
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="w-3 h-3 text-[#0b4a5c]" />
                            {exp.company}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3 h-3 text-[#0b4a5c]" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-[#0b4a5c]" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* ======================== Chevron ======================== */}
                      <ChevronDown
                        className={`w-4 h-4 text-gray-600 flex-shrink-0 mt-1 transition-all duration-300 group-hover:text-[#00e5ff] ${
                          isOpen ? "rotate-180 text-[#00e5ff]" : ""
                        }`}
                      />
                    </button>

                    {/* ======================== Expandable content ======================== */}
                    <div
                      className={`transition-all duration-400 ease-in-out ${
                        isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                      } overflow-hidden`}
                    >
                      <div className="px-5 pb-5 flex flex-col gap-5 border-t border-[#00e5ff]/8">

                        {/* ======================== Description ======================== */}
                        <p className="text-gray-300 text-sm leading-relaxed pt-4">
                          {exp.description}
                        </p>

                        {/* ======================== Highlights ======================== */}
                        <div>
                          <p className="text-[#7df9ff] font-mono text-[10px] mb-3">$ cat highlights.txt</p>
                          <ul className="flex flex-col gap-2">
                            {exp.highlights.map((h, j) => (
                              <li key={j} className="flex items-start gap-2.5 text-gray-500 text-xs leading-relaxed">
                                <span className="text-[#00b8d4] font-mono mt-0.5 flex-shrink-0">›</span>
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* ======================== Stack ======================== */}
                        <div>
                          <p className="text-[#0097a7] font-mono text-[10px] mb-3">$ ls stack/</p>
                          <div className="flex flex-wrap gap-2">
                            {exp.stack.map((s) => (
                              <span
                                key={s}
                                className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#00e5ff]/6 text-[#7df9ff] border border-[#00e5ff]/15 hover:border-[#00e5ff]/30 transition-colors duration-200"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
