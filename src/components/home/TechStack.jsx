"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Importing all required icons from react-icons
import { 
  SiJavascript, SiTypescript, SiTailwindcss, SiBootstrap, SiDaisyui,
  SiNextdotjs, SiRedux, SiGreensock, SiFramer, SiExpress,
  SiGraphql, SiJsonwebtokens, SiFirebase, SiSupabase, SiMongodb, SiMysql,
  SiCanva, SiPostman, SiVercel, SiNetlify,
  SiNodemon, SiCloudinary
} from "react-icons/si";

import { 
  FaHtml5, FaCss3Alt, FaReact, FaVuejs, FaNodeJs, 
  FaGithub, FaGitAlt, FaFigma, FaDocker, 
  FaScroll, FaShieldAlt, FaLock, FaBolt 
} from "react-icons/fa";

// VS Code icon
import { VscVscode } from "react-icons/vsc";
import LightfallGSAP from "../Lightfallgsap";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Tech Data using direct React Icons
const techData = [
  { name: "HTML", category: "Frontend", icon: <FaHtml5 className="text-[#E34F26]" /> },
  { name: "CSS", category: "Frontend", icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { name: "JavaScript", category: "Language", icon: <SiJavascript className="text-[#F7DF1E]" /> },
  { name: "TypeScript", category: "Language", icon: <SiTypescript className="text-[#3178C6]" /> },
  { name: "Tailwind CSS", category: "Styling", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  { name: "Bootstrap", category: "Styling", icon: <SiBootstrap className="text-[#7952B3]" /> },
  { name: "DaisyUI", category: "Styling", icon: <SiDaisyui className="text-[#1AD1A5]" /> },
  { name: "React.js", category: "Frontend", icon: <FaReact className="text-[#61DAFB]" /> },
  { name: "Next.js", category: "Fullstack", icon: <SiNextdotjs className="text-white" /> },
  { name: "Vue.js", category: "Frontend", icon: <FaVuejs className="text-[#4FC08D]" /> },
  { name: "Redux / Toolkit", category: "State Mgmt", icon: <SiRedux className="text-[#764ABC]" /> },
  { name: "GSAP", category: "Animation", icon: <SiGreensock className="text-[#88CE02]" /> },
  { name: "ScrollTrigger", category: "Animation", icon: <FaScroll className="text-[#88CE02]" /> },
  { name: "Framer Motion", category: "Animation", icon: <SiFramer className="text-[#0055FF]" /> },
  { name: "Node.js", category: "Backend", icon: <FaNodeJs className="text-[#339933]" /> },
  { name: "Express.js", category: "Backend", icon: <SiExpress className="text-white" /> },
  { name: "GraphQL", category: "API", icon: <SiGraphql className="text-[#E10098]" /> },
  { name: "JWT / OAuth", category: "Security", icon: <SiJsonwebtokens className="text-white" /> },
  { name: "NextAuth.js", category: "Auth", icon: <FaShieldAlt className="text-[#EB5424]" /> },
  { name: "Better Auth", category: "Auth", icon: <FaLock className="text-gray-300" /> },
  { name: "Firebase", category: "BaaS", icon: <SiFirebase className="text-[#FFCA28]" /> },
  { name: "Supabase", category: "Database / BaaS", icon: <SiSupabase className="text-[#3ECF8E]" /> },
  { name: "MongoDB Atlas", category: "Database", icon: <SiMongodb className="text-[#47A248]" /> },
  { name: "MySQL", category: "Database", icon: <SiMysql className="text-[#4479A1]" /> },
  { name: "Git", category: "Version Control", icon: <FaGitAlt className="text-[#F05032]" /> },
  { name: "GitHub", category: "Version Control", icon: <FaGithub className="text-white" /> },
  { name: "VS Code", category: "Editor", icon: <VscVscode className="text-[#007ACC]" /> },
  { name: "Figma", category: "Design", icon: <FaFigma className="text-[#F24E1E]" /> },
  { name: "Canva", category: "Design", icon: <SiCanva className="text-[#00C4CC]" /> },
  { name: "Postman", category: "API Testing", icon: <SiPostman className="text-[#FF6C37]" /> },
  { name: "Thunder Client", category: "API Testing", icon: <FaBolt className="text-[#00A9E0]" /> },
  { name: "Docker", category: "DevOps", icon: <FaDocker className="text-[#2496ED]" /> },
  { name: "Vercel", category: "Hosting", icon: <SiVercel className="text-white" /> },
  { name: "Netlify", category: "Hosting", icon: <SiNetlify className="text-[#00C7B7]" /> },
  { name: "Nodemon", category: "Tools", icon: <SiNodemon className="text-[#76D04B]" /> },
  { name: "Cloudinary", category: "Media Mgmt", icon: <SiCloudinary className="text-[#3448C5]" /> },
];

export default function TechStack() {
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const maxScroll = techData.length + 3;

      function updateStackPositions(progress) {
        const currentScrollOffset = progress * maxScroll;

        cardsRef.current.forEach((card, index) => {
          if (!card) return;

          const relativeIndex = index - currentScrollOffset + 2;

          const yOffset = relativeIndex * 50;
          const xOffset = Math.sin(relativeIndex * 0.25) * 60;
          const scale = Math.max(0.6, 1 - Math.abs(relativeIndex) * 0.06);

          let opacity = 1;
          if (relativeIndex < 0) {
            opacity = 1 + relativeIndex * 1.5;
          } else if (relativeIndex > 5) {
            opacity = 1 - (relativeIndex - 5) * 0.2;
          }

          const rotation = Math.sin(relativeIndex * 0.4) * 3;
          const isActive = relativeIndex >= -0.5 && relativeIndex < 0.5;

          // Glassmorphic active state adjustments
          const borderColor = isActive ? "rgba(96, 165, 250, 0.6)" : "rgba(255, 255, 255, 0.15)";
          const boxShadow = isActive
            ? "0 20px 40px rgba(0, 0, 0, 0.6), 0 0 25px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.3)"
            : "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)";

          gsap.set(card, {
            y: yOffset,
            x: xOffset,
            scale: scale,
            rotation: rotation,
            opacity: Math.max(0, opacity),
            zIndex: 100 - Math.round(Math.abs(relativeIndex) * 10),
            visibility: opacity <= 0 ? "hidden" : "visible",
            borderColor: borderColor,
            boxShadow: boxShadow,
          });
        });
      }

      updateStackPositions(0);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: true,
        start: "top top",
        end: "+=4000",
        scrub: 0.5,
        onUpdate: (self) => {
          updateStackPositions(self.progress);
        },
      });

      gsap.from(".content-col > *", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <section
        ref={sectionRef}
        id="home"
        className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#060112] px-[5%] pb-16 pt-20 md:pt-30"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_60%)] blur-[60px] lg:h-[600px] lg:w-[600px]"></div>

<LightfallGSAP />

        <div className="z-10 flex w-full max-w-[1400px] flex-col items-center justify-between gap-16 lg:flex-row lg:gap-16">
          <div className="content-col mx-auto flex-1 text-center lg:mx-0 lg:max-w-[550px] lg:text-left">
            <span className="mb-6 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-[3px] text-blue-500">
             Skills & Tools
            </span>
            <h2 className="mb-6 bg-gradient-to-b from-white to-[#A0A0A0] bg-clip-text text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-transparent">
              Technologies &
              <span className="bg-gradient-to-r from-[#814bff] via-[#e2378f] to-[#f97316] bg-clip-text text-transparent">
              Frameworks.<br />
            </span>
              
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-gray-400">
           As a tech-agnostic developer, I adapt quickly and use the
best tools for the job — from pixel-perfect frontend architecture
and seamless GSAP animations to scalable backend systems and secure
database management.
            </p>
          </div>

          <div className="flex h-[450px] w-full flex-1 items-center justify-center lg:h-[600px] lg:justify-center">
            <div className="relative h-full w-[300px] perspective-[1200px] lg:w-[340px]">
              {techData.map((tech, i) => (
                <div
                  key={i}
                  ref={(el) => (cardsRef.current[i] = el)}
                  // Updated classes for a premium Glassmorphism effect
                  className="absolute left-0 top-1/2 -mt-[38px] flex h-[76px] w-full items-center gap-4 rounded-2xl border bg-white/10 px-5 backdrop-blur-2xl will-change-transform shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-white/15 transition-colors duration-300"
                  style={{ transformOrigin: "center center" }}
                >
                  {/* Icon Wrapper - Also made glassy */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md">
                    {tech.icon}
                  </div>
                  
                  <div className="flex flex-col justify-center">
                    <div className="text-[1.05rem] font-semibold tracking-wide text-white">
                      {tech.name}
                    </div>
                    <div className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-[1.5px] text-gray-400">
                      {tech.category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}