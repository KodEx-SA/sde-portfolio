"use client"

import Image from "next/image"
import { ExternalLink, ArrowUpRight, Globe } from "lucide-react"
import { FaGithub } from "react-icons/fa"

const projects = [
  {
    title: "Driver Drowsiness and Fatigue Monitoring System",
    description: "A computer-vision system that monitors facial cues such as eye closure, yawning and looking away. It calculates a real-time fatigue score, raises high-risk alerts and provides event logs, trends and data export.",
    image: "",
    tags: ["Computer Vision", "Python"],
    stack: ["Python", "OpenCV", "MediaPipe", "Streamlit", "NumPy", "Pandas"],
    github: null,
    live: null,
    year: "Featured",
    status: "Project",
    featured: true,
  },
  {
    title: "CodeMentor",
    description: "A code-review learning platform designed to support learning through structured code feedback.",
    image: "",
    tags: ["Learning", "Web App"],
    stack: ["Django", "Django REST Framework"],
    github: null,
    live: null,
    year: "Featured",
    status: "Project",
    featured: true,
  },
  {
    title: "Clare",
    description: "An AI voice assistant with a web dashboard, ten registered tools, memory and a searchable knowledge base. Currently in progress.",
    image: "",
    tags: ["AI", "Voice Assistant"],
    stack: ["LiveKit Agents", "Deepgram", "Groq", "Cartesia", "Supabase", "Next.js", "PostgreSQL"],
    github: null,
    live: null,
    year: "In progress",
    status: "In progress",
    featured: true,
  },
  {
    title: "Jarvis",
    description: "An agentic personal assistant in progress, intended to support voice commands, browsing, email, calendar, coding help, app control and reminders.",
    image: "",
    tags: ["AI Agents", "Automation"],
    stack: [],
    github: null,
    live: null,
    year: "In progress",
    status: "In progress",
    featured: true,
  },
  {
    title: "Spendly",
    description: "An AI expense tracker built to help users organise and understand spending.",
    image: "",
    tags: ["AI", "Finance"],
    stack: ["Next.js 15", "Supabase", "Anthropic API"],
    github: null,
    live: null,
    year: "Project",
    status: "Project",
    featured: false,
  },
  {
    title: "eDuBaskets",
    description: "A student hamper e-commerce application with online payment integration.",
    image: "",
    tags: ["E-Commerce"],
    stack: ["Next.js", "Supabase", "PayFast"],
    github: null,
    live: null,
    year: "Project",
    status: "Project",
    featured: false,
  },
  {
    title: "SafeCircle",
    description: "A family safety mobile application built with Expo and React Native.",
    image: "",
    tags: ["Mobile"],
    stack: ["Expo", "React Native"],
    github: null,
    live: null,
    year: "Project",
    status: "Project",
    featured: false,
  },
  {
    title: "Bilingual Catechism App",
    description: "A Flutter Android app for a Pentecostal Holiness Church, supporting Setswana and English, quizzes and progress tracking.",
    image: "",
    tags: ["Mobile", "Education"],
    stack: ["Flutter", "Android"],
    github: null,
    live: null,
    year: "Project",
    status: "Project",
    featured: false,
  },
  {
    title: "ETS WiFi Captive Portal",
    description: "A Node.js, Express and SQLite captive portal with encryption, authentication and an admin dashboard. Submitted as a partial but functional build with handover documents.",
    image: "",
    tags: ["Networking", "Web App"],
    stack: ["Node.js", "Express", "SQLite"],
    github: null,
    live: null,
    year: "Submitted",
    status: "Partial build",
    featured: false,
  },
  {
    title: "Trading-R1 Trace Market",
    description: "A hackathon project for the Agora Agents Hackathon, deployed to Arc Testnet and submitted.",
    image: "/assets/images/screen5.png",
    tags: ["Hackathon", "AI", "Web3"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "Foundry"],
    github: "https://github.com/KodEx-SA/trading-r1",
    live: "https://trading-r1-trace-market.vercel.app/",
    year: "2026",
    status: "Submitted",
    featured: false,
  },
]

function TerminalPlaceholder({ title }: { title: string }) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-[#04070d] p-6">
      <div className="w-full max-w-xs font-mono text-xs space-y-1.5">
        <p className="text-[#00e5ff]">$ npm run dev</p>
        <p className="text-gray-700">&gt; building {title.toLowerCase().replace(/\s+/g, "-")}...</p>
        <p className="text-gray-700">&gt; compiled successfully</p>
        <p className="text-[#00ff9c]">&gt; ready on localhost:3000</p>
        <span className="inline-block w-1.5 h-3.5 bg-[#7df9ff] animate-pulse align-middle" />
      </div>
    </div>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 md:px-20 overflow-hidden">

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ======================== Header ======================== */}
        <div className="flex flex-col gap-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#00e5ff]/30 bg-[#00e5ff]/5 text-[#00e5ff] text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]" />
            [ 04 // projects.work ]
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white font-mono">
            Featured <span className="text-[#7df9ff]">Work</span>
          </h2>
          <div className="w-10 h-0.5 bg-[#00e5ff]/50" />
        </div>

        {/* ======================== FEATURED ======================== */}
        <div className="flex flex-col gap-5 mb-10">
          {featured.map((project, i) => (
            <div
              key={i}
              className="hud-corners group grid grid-cols-1 md:grid-cols-2 rounded-md border border-[#00e5ff]/20 bg-[#05090f] overflow-hidden hover:border-[#00e5ff]/30 transition-all duration-400 hover:shadow-[0_0_40px_rgba(125,249,255,0.06)]"
            >
              {/* ======================== Image panel ======================== */}
              <div className={`h-56 md:h-auto relative overflow-hidden flex-shrink-0 ${i % 2 !== 0 ? "md:order-last" : ""}`}>
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1152px) 576px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
                    />
                    {/* ======================== Side fade into content ======================== */}
                    <div className={`absolute inset-y-0 w-28 z-10 ${
                      i % 2 !== 0
                        ? "left-0 bg-gradient-to-r from-[#05090f] to-transparent"
                        : "right-0 bg-gradient-to-l from-[#05090f] to-transparent"
                    }`} />
                    {/* Bottom fade */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#05090f]/70 to-transparent z-10 md:hidden" />
                    {/* Color tint on hover */}
                    <div className="absolute inset-0 bg-[#00e5ff]/0 group-hover:bg-[#00e5ff]/5 transition-colors duration-400 z-10" />
                  </>
                ) : (
                  <TerminalPlaceholder title={project.title} />
                )}
              </div>

              {/* ======================== Content panel ======================== */}
              <div className="p-6 md:p-8 lg:p-10 flex flex-col gap-4 justify-center">
                {/* ======================== Meta ======================== */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#00e5ff]/10 border border-[#00e5ff]/20 text-[#00e5ff]">
                    <span className="w-1 h-1 rounded-full bg-[#7df9ff] animate-pulse" />
                    PRJ-{String(i + 1).padStart(2, "0")} · {project.year}
                  </span>
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[9px] font-mono px-2 py-0.5 rounded-sm bg-[#00e5ff]/[0.04] border border-[#00e5ff]/15 text-[#8fb3bd]">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* ======================== Title ======================== */}
                <h3 className="text-white font-mono font-bold text-xl md:text-2xl group-hover:text-[#7df9ff] transition-colors duration-200 leading-snug">
                  {project.title}
                </h3>

                {/* ======================== Animated underline ======================== */}
                <div className="h-px w-8 group-hover:w-full bg-gradient-to-r from-[#00e5ff]/60 to-transparent transition-all duration-500 ease-out" />

                <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>

                {/* ======================== Stack ======================== */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span key={s} className="text-[10px] font-mono px-2.5 py-1 rounded-sm bg-white/3 text-[#8fb3bd] border border-white/6 hover:border-[#00e5ff]/30 hover:text-[#c9fbff] transition-colors duration-200">
                      {s}
                    </span>
                  ))}
                </div>

                {/* ======================== Buttons ======================== */}
                <div className="flex gap-3 pt-1">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex items-center gap-1.5 text-xs font-mono font-bold text-black bg-[#00e5ff] hover:bg-[#7df9ff] px-5 py-2.5 rounded-lg transition-all duration-200 shadow-[0_0_16px_rgba(125,249,255,0.3)] hover:shadow-[0_0_28px_rgba(125,249,255,0.5)] hover:-translate-y-px"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      Live Demo
                      <ExternalLink className="w-3 h-3 opacity-60 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-[#7df9ff] border border-[#00e5ff]/25 hover:border-[#7df9ff]/50 hover:bg-[#00e5ff]/8 px-5 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-px"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ======================== REST - compact cards with thumbnails ======================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rest.map((project, i) => (
            <div
              key={i}
              className="hud-corners group rounded-md border border-[#00e5ff]/20 bg-[#05090f] hover:border-[#00e5ff]/25 hover:shadow-[0_0_24px_rgba(125,249,255,0.05)] transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-0.5"
            >
              {/* Thumbnail */}
              <div className="relative h-32 w-full overflow-hidden flex-shrink-0">
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05090f] via-[#05090f]/20 to-transparent" />
                    <div className="absolute inset-0 bg-[#00e5ff]/0 group-hover:bg-[#00e5ff]/5 transition-colors duration-300" />
                  </>
                ) : (
                  <div className="w-full h-full bg-[#04070d] flex items-center justify-center">
                    <div className="font-mono text-[9px] text-gray-800 space-y-1 px-3">
                      <p className="text-[#0b2a36]">$ npm run dev</p>
                      <p>&gt; ready...</p>
                    </div>
                  </div>
                )}

                {/* ======================== Year badge ======================== */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-[#00e5ff]/20 text-[#00b8d4]">
                    PRJ-{String(featured.length + i + 1).padStart(2, "0")} · {project.year}
                  </span>
                </div>

                {/* ======================== Live indicator ======================== */}
                <div className="absolute top-2 right-2 z-10">
                  <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-[#00e5ff]/20 text-[#00e5ff]">
                    {project.status}
                  </span>
                </div>
              </div>

              {/* ======================== Content ======================== */}
              <div className="flex flex-col gap-2.5 p-4 flex-1">
                {/* ======================== Tags ======================== */}
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[8px] font-mono px-1.5 py-0.5 rounded-full bg-[#00e5ff]/8 border border-[#00e5ff]/15 text-[#0097a7]">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* ======================== Title ======================== */}
                <h3 className="text-white font-mono font-bold text-xs group-hover:text-[#7df9ff] transition-colors duration-200 leading-snug">
                  {project.title}
                </h3>

                {/* ======================== Description ======================== */}
                <p className="text-gray-700 text-[10px] leading-relaxed flex-1 line-clamp-3">
                  {project.description}
                </p>

                {/* ======================== Stack pills ======================== */}
                <div className="flex flex-wrap gap-1">
                  {project.stack.slice(0, 2).map((s) => (
                    <span key={s} className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-white/3 text-gray-700">
                      {s}
                    </span>
                  ))}
                  {project.stack.length > 2 && (
                    <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-white/3 text-gray-800">
                      +{project.stack.length - 2}
                    </span>
                  )}
                </div>

                {/* ======================== Action links ======================== */}
                <div className="flex items-center gap-3 pt-2 border-t border-[#00e5ff]/8">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] font-mono text-[#00e5ff] hover:text-[#c9fbff] transition-colors"
                    >
                      <ArrowUpRight className="w-3 h-3" />
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] font-mono text-gray-700 hover:text-gray-400 transition-colors"
                    >
                      <FaGithub className="w-3 h-3" />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ======================== View all ======================== */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/KodEx-SA"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm font-mono text-gray-600 hover:text-[#7df9ff] border border-white/8 hover:border-[#00e5ff]/25 px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-px"
          >
            <FaGithub className="w-4 h-4" />
            View all projects on GitHub
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </div>
      </div>
    </section>
  )
}
