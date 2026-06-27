"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaExternalLinkAlt } from "react-icons/fa";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projectsData = [
  {
    id: 1,
    title: "Zero Olympiad",
    description: "Zero Olympiad empowers students to become Global Citizens by mastering the UN's 17 SDGs. From Zero Poverty to Zero Hunger, we prepare future leaders to navigate World Affairs.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779348906/Zero-Olympiad-Cultivating-Global-Leaders-from-Bangladesh-05-21-2026_01_22_PM_jjcs6w.png",
    link: "https://www.zeroolympiad.com/",
    tech: ["Next.js", "Tailwind", "NextAuth.js", "Redux", "GSAP", "Supabase"],
    glow: "group-hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] group-hover:border-cyan-500/40"
  },
  {
    id: 2,
    title: "GLTS : Global Leadership",
    description: "Transform your potential into global excellence with GLTS by Faatiha Aayat. An exclusive professional development program for strategic leadership and global representation.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779348881/GLTS-Global-Leadership-Training-Skills-Faatiha-Aayat-05-21-2026_01_23_PM_gdwluf.png",
    link: "https://glts.faatihaaayat.com/",
    tech: ["Next.js", "Tailwind", "Supabase Auth", "Redux", "GSAP", "Express.js"],
    glow: "group-hover:shadow-[0_0_40px_rgba(236,72,153,0.15)] group-hover:border-pink-500/40"
  },
  {
    id: 3,
    title: "Axialoop",
    description: "Empowering Businesses Through Advanced AI Transformation. Your Strategic AI Partner for Seamless Solutions at 360 Degrees.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1781001892/axialoop-vercel-app-en-06-09-2026_04_44_PM_qvrmwn.png",
    link: "https://axialoop.vercel.app/en",
    tech: ["Next.js", "Tailwind", "Redux Toolkit", "GSAP", "Framer Motion"],
    glow: "group-hover:shadow-[0_0_40px_rgba(16,185,129,0.15)] group-hover:border-emerald-500/40"
  },
  {
    id: 4,
    title: "William White",
    description: "With decades of combined legal experience, our firm is dedicated to delivering high-caliber, strategic solutions for our clients. We combine seasoned courtroom expertise with personalized client care.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1781783904/alabamaoutside-vercel-app-06-18-2026_05_57_PM_nhtsww.png",
    link: "https://alabamaoutside.vercel.app/",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Swiper", "Lucide React"],
    glow: "group-hover:shadow-[0_0_40px_rgba(245,158,11,0.15)] group-hover:border-amber-500/40"
  }
];

export default function ProjectsSection() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Heading Entry Animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards Stagger Reveal Animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15, // Stagger effect for grid
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      id="projects" 
      className="relative min-h-screen w-full bg-[#060112] px-6 py-24 lg:py-32 overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute top-0 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.06)_0%,transparent_70%)] blur-[80px]"></div>
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[600px] w-[600px] translate-x-1/3 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.06)_0%,transparent_70%)] blur-[80px]"></div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16 md:mb-24">
          <span className="mb-4 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-[3px] text-blue-400">
            Portfolio
          </span>
          <h2 className="mb-6 bg-gradient-to-b from-white to-[#A0A0A0] bg-clip-text text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-transparent">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400 leading-relaxed">
            A selection of recent work. Building robust, full-stack applications with modern technologies that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0720]/50 backdrop-blur-xl transition-all duration-500 ${project.glow}`}
            >
              {/* Project Image Box */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Floating "View Live" Button on Hover */}
                <div className="absolute inset-0 bg-[#060112]/20 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 flex items-center justify-center">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 flex items-center gap-3 rounded-full border border-white/20 bg-black/70 px-6 py-3 font-semibold text-white hover:bg-white hover:text-black"
                  >
                    <span>View Live</span>
                    <FaExternalLinkAlt className="text-sm" />
                  </a>
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-8">
                <h3 className="mb-3 text-2xl font-bold text-white transition-colors">
                  {project.title}
                </h3>
                
                <p className="mb-6 text-base leading-relaxed text-gray-400 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i} 
                      className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}