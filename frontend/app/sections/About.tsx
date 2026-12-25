"use client"

import Image from "next/image"
import { MapPin, Briefcase, GraduationCap, Code2 } from "lucide-react"

const focusAreas = [
  { title: "Web development", detail: "Frontend and backend applications" },
  { title: "AI integration", detail: "LLM APIs, voice assistants and automation" },
  { title: "Computer vision", detail: "Python, OpenCV and MediaPipe" },
  { title: "IT support", detail: "Hardware, software and networking support" },
]

const facts = [
  { icon: MapPin, label: "Location", value: "Mabeskraal, Rustenburg, North West, South Africa" },
  { icon: Briefcase, label: "Work preference", value: "Remote first · Hybrid second · On-site last" },
  { icon: GraduationCap, label: "Education", value: "NCV Level 4, Information Technology · Orbit TVET College (2022–2024)" },
  { icon: Code2, label: "GitHub", value: "github.com/KodEx-SA" },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 md:px-20 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ======================== Header ======================== */}
        <div className="flex flex-col gap-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#00e5ff]/30 bg-[#00e5ff]/5 text-[#00e5ff] text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]" />
            [ 02 // about.me ]
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white font-mono">
            Who Am <span className="text-[#7df9ff]">I?</span>
          </h2>
          <div className="w-10 h-0.5 bg-[#00e5ff]/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16 items-start">

          {/* ======================== Left ======================== */}
          <div className="flex flex-col gap-8">

            {/* ======================== Photo ======================== */}
            <div className="relative w-fit">
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-[#00e5ff]/20 to-transparent blur" />
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-[#00e5ff]/20">
                <Image
                  src="/assets/images/my_pic.png"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt="Portrait of Ashley Koketso Motsie"
                />
              </div>
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#00e5ff]/50" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#00e5ff]/50" />
            </div>

            {/* ======================== Facts ======================== */}
            <div className="flex flex-col gap-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 group">
                  <div className="mt-0.5 w-7 h-7 rounded-md bg-[#00e5ff]/8 border border-[#00e5ff]/15 flex items-center justify-center flex-shrink-0 group-hover:border-[#00e5ff]/35 transition-colors duration-200">
                    <Icon className="w-3.5 h-3.5 text-[#00e5ff]" />
                  </div>
                  <div>
                    <p className="text-gray-700 font-mono text-[9px] uppercase tracking-widest">{label}</p>
                    <p className="text-gray-300 font-mono text-xs mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ======================== Right ======================== */}
          <div className="flex flex-col gap-8">

            {/* ======================== Bio ======================== */}
            <div className="space-y-4">
              <p className="text-gray-400 text-sm leading-relaxed">
                I&apos;m a software developer and AI engineer based in Mabeskraal, Rustenburg, South Africa, with about one year of professional experience across web development, LLM API integration and IT support.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                My work spans React and Next.js interfaces, TypeScript and Node.js applications, Python projects, AI voice assistants, computer vision, e-commerce and business tools. I also bring design and content skills, including photography, graphic design and video editing.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Through my GitHub identity{" "}
                <a
                  href="https://github.com/KodEx-SA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7df9ff] hover:text-[#c9fbff] transition-colors"
                >
                  KodEx-SA
                </a>
                , I contribute to open-source work and develop projects under the KodEx-SA identity. I’m particularly interested in software development, AI integration, automation, Python/Django and PropTech.
              </p>
            </div>

            {/* ======================== Current focus ======================== */}
            <div>
              <p className="text-[#00b8d4] font-mono text-[10px] mb-4">$ ls focus_areas/</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {focusAreas.map((item) => (
                  <div key={item.title} className="p-3.5 rounded-xl border border-[#00e5ff]/10 bg-[#00e5ff]/3">
                    <p className="text-white font-mono text-xs font-bold">{item.title}</p>
                    <p className="text-gray-600 font-mono text-[10px] mt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
