"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaDiscord,
  FaLocationDot,
  FaEnvelope,
  FaPhone,
  FaRocket,
  FaComments,
  FaCheck,
} from "react-icons/fa6";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// FIX 1: Discord copy button component
function DiscordCopy() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("fahad_5562").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 text-sm text-gray-300 hover:text-purple-400 transition-colors cursor-pointer bg-transparent border-none p-0"
      title="Click to copy Discord username"
    >
      <span>
        Discord:{" "}
        <strong className="text-gray-100">fahad_5562</strong>
      </span>
      <span className="ml-1 text-xs text-purple-400">
        {copied ? <FaCheck /> : "📋"}
      </span>
    </button>
  );
}

export default function AboutSection() {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    // FIX 2: ScrollTrigger sticky — use matchMedia correctly, not invalid `media` option
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!containerRef.current || !leftColRef.current) return;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: leftColRef.current,
        pinSpacing: false,
      });
    });

    // Scroll reveal for right column blocks
    const ctx = gsap.context(() => {
      if (!rightColRef.current) return;
      const blocks = rightColRef.current.querySelectorAll(".story-block");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, rightColRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#060112] text-white bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `url('https://res.cloudinary.com/dp08caz1r/image/upload/v1782534055/animated-hero-with-javascript-canvas_hu10009512373843593270_zdkdx9.webp')`,
      }}
    >
      {/* FIX 3: Reduced blur intensity for better mobile performance */}
      <div className="absolute inset-0 bg-[#060112]/85 backdrop-blur-[2px] z-0" />

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col px-4 sm:px-6 py-20 lg:flex-row lg:gap-16 lg:py-32">

        {/* === LEFT COLUMN: Sticky Profile Card === */}
        <div ref={leftColRef} className="w-full lg:h-[calc(100vh-160px)] lg:w-[380px] xl:w-[420px]">
          <div className="rounded-3xl border border-white/10 bg-[#0d0720]/75 p-6 sm:p-8 backdrop-blur-sm shadow-2xl shadow-purple-500/10">

            {/* FIX 4: aspect-square instead of aspect-[3/4] for profile photo */}
            <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-2xl border border-purple-500/30">
              <Image
                src="https://res.cloudinary.com/dsga4gyw9/image/upload/v1778241339/WhatsApp_Image_2026-05-03_at_8.31.37_PM_nh3ddd.jpg"
                alt="Md Sefat Ullah Fahad — Full Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Basic Info */}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-gray-200 to-purple-400 bg-clip-text text-transparent">
              Md Sefat Ullah Fahad
            </h1>
            <p className="mt-1 text-purple-400 font-medium tracking-wide uppercase text-xs sm:text-sm">
              Full Stack Developer & Accountant
            </p>

            <div className="my-5 border-t border-white/10" />

            {/* Meta Info */}
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-purple-400">
                  <FaLocationDot className="text-base" />
                </span>
                <span className="leading-relaxed text-sm">
                  Rajshahi Shaheed A. H. M. Kamaruzzaman Stadium
                </span>
              </div>

              {/* FIX 5: Email — break-all instead of truncate */}
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-purple-400">
                  <FaEnvelope className="text-base" />
                </span>
                <a
                  href="mailto:fahad.web.code@gmail.com"
                  className="hover:text-purple-400 transition-colors text-sm break-all"
                >
                  fahad.web.code@gmail.com
                </a>
              </div>

              {/* FIX 6: Phone with correct country code */}
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-purple-400">
                  <FaPhone className="text-base" />
                </span>
                <a
                  href="tel:+8801943850789"
                  className="hover:text-purple-400 transition-colors text-sm"
                >
                  +880 1943-850789
                </a>
              </div>

              {/* FIX 7: Discord with copy-to-clipboard */}
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-purple-400">
                  <FaDiscord className="text-base" />
                </span>
                <DiscordCopy />
              </div>
            </div>

            <div className="my-5 border-t border-white/10" />

            {/* FIX 8: Social icons — consistent color on hover, all start white/muted */}
            <div className="flex flex-wrap gap-3">
              {[
                {
                  href: "https://github.com/Sefat-Ullah-Fahad",
                  icon: <FaGithub />,
                  label: "GitHub",
                  color: "hover:text-white hover:border-white/40",
                },
                {
                  href: "https://www.linkedin.com/in/md-fahad-3a0910396/",
                  icon: <FaLinkedin />,
                  label: "LinkedIn",
                  color: "hover:text-[#0a66c2] hover:border-[#0a66c2]/50",
                },
                {
                  href: "https://www.facebook.com/sefat.ullah.fahad",
                  icon: <FaFacebook />,
                  label: "Facebook",
                  color: "hover:text-[#1877f2] hover:border-[#1877f2]/50",
                },
                {
                  href: "https://www.instagram.com/sifatullahfahad/",
                  icon: <FaInstagram />,
                  label: "Instagram",
                  color: "hover:text-[#e1306c] hover:border-[#e1306c]/50",
                },
              ].map(({ href, icon, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 text-xl transition-all duration-200 ${color}`}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN: Scrolling Story === */}
        <div ref={rightColRef} className="mt-12 flex-1 space-y-16 lg:mt-0 lg:space-y-24">

          {/* Section 1: Intro */}
          <div className="story-block space-y-4">
            <span className="text-xs uppercase tracking-[3px] text-purple-400 font-bold">
              Introduction
            </span>
            <h3 className="text-2xl md:text-4xl font-bold leading-snug">
              Turning complex logic into smooth, pixel-perfect user experiences.
            </h3>
            <p className="text-lg text-gray-400 leading-relaxed">
              Hi, I am Sefatullah Fahad, a passionate Full-Stack Web Developer.
              I love building fast, scalable, and user-friendly web applications
              from scratch. As a tech-agnostic developer, I adapt quickly and
              use the best tools, frameworks, and technologies required to turn
              your ideas into clean, efficient code!
            </p>
          </div>

          {/* Section 2: Biography */}
          <div className="story-block space-y-6">
            <span className="text-xs uppercase tracking-[3px] text-purple-400 font-bold">
              Biography
            </span>
            <h3 className="text-2xl md:text-3xl font-bold">
              A unique mindset: code & precision
            </h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I am a Full-Stack Web Developer and Accountant currently
                managing dual responsibilities at{" "}
                <strong className="text-gray-200">Experivia</strong>. Balancing
                the logic of clean code with the precision of financial data has
                allowed me to develop a unique problem-solving mindset.
              </p>
              <p>
                My development approach is highly adaptive — I build fast,
                scalable, and secure web applications, choosing the best tools
                and technologies for each project&apos;s unique needs. I
                thoroughly enjoy crafting custom backend APIs, optimizing
                databases, and turning complex logic into smooth user
                experiences.
              </p>
              <p>
                Driven by a passion for technology and management, my future
                goal is to bridge the gap between software engineering and
                business operations, building high-impact tech solutions that
                solve real-world problems.
              </p>
            </div>
          </div>

          {/* Section 3: Experience Timeline */}
          <div className="story-block space-y-8">
            <span className="text-xs uppercase tracking-[3px] text-purple-400 font-bold">
              Experience
            </span>
            <h3 className="text-2xl md:text-3xl font-bold">
              Professional journey
            </h3>

            <div className="relative border-l border-white/10 pl-6 space-y-10">
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full bg-purple-500 ring-4 ring-[#060112]" />
                <span className="text-xs text-purple-400 font-semibold bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full">
                  April 2026 – Present
                </span>
                <h4 className="text-xl font-bold mt-3">
                  Full-Stack Developer & Accountant{" "}
                  <span className="text-sm font-normal text-purple-400">
                    (Permanent)
                  </span>
                </h4>
                <p className="text-sm text-gray-400 font-medium">Experivia</p>
                <ul className="mt-3 space-y-2 text-sm text-gray-400 list-disc list-inside">
                  <li>
                    Building scalable web applications and developing custom
                    WordPress widgets to extend core site functionalities.
                  </li>
                  <li>
                    Managing backend APIs and optimizing MongoDB structures for
                    smooth system operations.
                  </li>
                  <li>
                    Handling complete bookkeeping, financial reporting, and data
                    analysis with absolute precision.
                  </li>
                </ul>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full bg-gray-600 ring-4 ring-[#060112]" />
                <span className="text-xs text-gray-400 font-semibold bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                  December 2025 – March 2026
                </span>
                <h4 className="text-xl font-bold mt-3">
                  Full-Stack Developer & Accountant{" "}
                  <span className="text-sm font-normal text-gray-400">
                    (Intern)
                  </span>
                </h4>
                <p className="text-sm text-gray-400 font-medium">Experivia</p>
                <p className="mt-2 text-sm text-gray-400">
                  Successfully completed a 4-month intensive internship,
                  contributing to both the development team and financial
                  operations. Promoted to a permanent full-time dual role ahead
                  of schedule due to exceptional performance.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Education */}
          <div className="story-block space-y-6">
            <span className="text-xs uppercase tracking-[3px] text-purple-400 font-bold">
              Education & discipline
            </span>
            <h3 className="text-2xl md:text-3xl font-bold">
              Academic benchmarks
            </h3>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <span className="text-xs text-purple-300 font-semibold">
                  2024 – Present
                </span>
                <h4 className="text-lg font-bold mt-1">Alim (2nd Year)</h4>
                <p className="text-xs text-gray-400 mb-3">
                  Khulna Nesaria Kamil Madrasah
                </p>
                <p className="text-sm text-gray-400">
                  Actively pursuing Islamic studies and general education while
                  balancing full-time professional software development and
                  accounting roles.
                </p>
              </div>

              <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <span className="text-xs text-gray-400 font-semibold">
                  Graduated: 2024
                </span>
                <h4 className="text-lg font-bold mt-1">Dakhil (SSC equivalent)</h4>
                <p className="text-xs text-gray-400 mb-3">
                  East Chitki D H D Madrasa
                </p>
                <p className="text-sm text-gray-400">
                  Completed primary and secondary education, building a strong
                  academic and moral foundation.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5: Current Focus & Languages */}
          <div className="story-block grid gap-8 md:grid-cols-2">
            <div>
              <span className="text-xs uppercase tracking-[3px] text-purple-400 font-bold block mb-4">
                Current focus
              </span>
              <div className="flex flex-wrap gap-2">
                {["AI Integration", "System Design", "Backend Scaling"].map(
                  (item) => (
                    <span
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300"
                    >
                      <FaRocket className="text-xs shrink-0" /> {item}
                    </span>
                  )
                )}
              </div>
            </div>
            <div>
              <span className="text-xs uppercase tracking-[3px] text-purple-400 font-bold block mb-4">
                Languages
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  "Bangla (Native)",
                  "English (Professional)",
                  "Hindi",
                ].map((lang) => (
                  <span
                    key={lang}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300"
                  >
                    <FaComments className="text-xs text-purple-400 shrink-0" />{" "}
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}