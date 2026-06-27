"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShapeGrid from "../ShapeGrid";


if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const servicesData = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    shortTitle: "End-to-End Solutions",
    description: "Building secure, scalable, and high-performance full-stack web applications from scratch using the MERN stack and Next.js.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779340426/ChatGPT_Image_May_21_2026_11_13_25_AM_yefnjf.png",
    glowColor: "rgba(59, 130, 246, 0.5)",
  },
  {
    id: 2,
    title: "Pixel-Perfect Frontend",
    shortTitle: "Figma to React/Next.js",
    description: "Converting Figma, Adobe XD, or any reference design into 100% identical, fully responsive, and clean-coded frontend interfaces.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779340572/ChatGPT_Image_May_21_2026_11_15_55_AM_qufiyk.png",
    glowColor: "rgba(242, 78, 30, 0.5)",
  },
  {
    id: 3,
    title: "Creative Web Animations",
    shortTitle: "Interactive UI/UX",
    description: "Crafting dynamic scroll-based animations and smooth transitions using GSAP, ScrollTrigger, and Framer Motion to elevate user engagement.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779340795/ChatGPT_Image_May_21_2026_11_19_43_AM_nopmif.png",
    glowColor: "rgba(168, 85, 247, 0.5)",
  },
  {
    id: 4,
    title: "Performance & SEO Optimization",
    shortTitle: "Speed & Visibility",
    description: "Optimizing loading speeds and Core Web Vitals using Next.js rendering methods (SSR/SSG) to ensure lightning-fast performance and SEO-friendly structures.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779344496/ChatGPT_Image_May_21_2026_12_21_19_PM_crpsrk.png",
    glowColor: "rgba(34, 197, 94, 0.5)",
  },
  {
    id: 5,
    title: "WordPress Development",
    shortTitle: "CMS & Custom Sites",
    description: "Developing custom WordPress websites, landing pages, and blogs that are fully editable, responsive, and easy for clients to manage.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779344637/ChatGPT_Image_May_21_2026_12_23_35_PM_j9hiem.png",
    glowColor: "rgba(56, 189, 248, 0.5)",
  },
  {
    id: 6,
    title: "Custom Web Applications",
    shortTitle: "Dashboards & E-Commerce",
    description: "Developing tailored web solutions, including secure authentication, complex state management, custom dashboards, and e-commerce platforms.",
    image: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1779344746/ChatGPT_Image_May_21_2026_12_25_25_PM_tpoh9f.png",
    glowColor: "rgba(234, 179, 8, 0.5)",
  }
];

export default function ServicesSection() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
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

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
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
      id="services" 
      className="relative min-h-screen w-full bg-[#060112] px-6 py-24 lg:py-32"
    >
      {/* === Canvas Background Wrapper === */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="sticky top-0 h-screen w-full">
          <ShapeGrid
            speed={0.5} 
            squareSize={45} 
            direction='diagonal' 
            borderColor='rgba(255, 255, 255, 0.12)' /* Increased opacity so grid is visible */
            hoverFillColor='rgba(168, 85, 247, 0.3)' /* Nice purple hover trail */
            shape='hexagon' 
            hoverTrailAmount={5} 
          />
          {/* Fading gradient to blend the top and bottom smoothly with other sections */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#060112] via-transparent to-[#060112] pointer-events-none"></div>
        </div>
      </div>

      {/* Actual Section Content - Added pointer-events-none so mouse passes through to Canvas */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] pointer-events-none">
        
        {/* Re-enable pointer events for the heading so text can be selected */}
        <div ref={headingRef} className="text-center mb-16 md:mb-24 pointer-events-auto">
          <span className="mb-4 inline-block rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-[3px] text-purple-400">
            What I Do
          </span>
          <h2 className="mb-6 bg-gradient-to-b from-white to-[#A0A0A0] bg-clip-text text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-transparent">
            My Expertise & Services
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400 leading-relaxed">
            Delivering high-end, scalable, and visually stunning web solutions customized to meet your business goals. From pixel-perfect frontend designs to robust backend architectures.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => (cardsRef.current[index] = el)}
              
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0720]/70 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-[#0d0720]/90 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] pointer-events-auto cursor-pointer"
              style={{
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
              }}
            >
              <div 
                className="absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-20 blur-2xl"
                style={{ backgroundColor: service.glowColor }}
              ></div>

              <div className="relative h-56 w-full overflow-hidden">
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0720] via-[#0d0720]/60 to-transparent"></div>
              </div>

              <div className="relative z-10 flex flex-1 flex-col p-8 pt-2">
                <span className="mb-3 block text-[0.7rem] font-bold uppercase tracking-[2px] text-purple-400">
                  {service.shortTitle}
                </span>
                <h3 className="mb-4 text-2xl font-bold text-white transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
                  {service.description}
                </p>
              </div>
              
              <div className="absolute top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#060112]/60 text-white/50 backdrop-blur-md border border-white/5 transition-all duration-500 group-hover:bg-purple-500/20 group-hover:text-purple-400 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-purple-500/40">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}