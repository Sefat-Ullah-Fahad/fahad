'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaEye, FaFacebook, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';



const WORDS = ['Node.js Developer', 'UI/UX Implementer', 'React.js Developer', 'Next.js Engineer'];

const WORD_COLORS = {
  'Full Stack Developer':   'text-green-400',
  'MERN Stack Developer':   'text-purple-400',
  'Next.js Engineer':       'text-orange-400',
  'React.js Developer':     'text-cyan-400',
  'TypeScript Developer':   'text-sky-400',
  'Problem Solver':         'text-yellow-400',
};

// const SOCIAL_LINKS = [
//   { icon: FaGithub,    url: 'https://github.com/Sefat-Ullah-Fahad',                  name: 'GitHub'    },
//   { icon: FaLinkedin,  url: 'https://www.linkedin.com/in/md-fahad-3a0910396/',       name: 'LinkedIn'  },
//   { icon: FaFacebook,  url: 'https://www.facebook.com/sefat.ullah.fahad',            name: 'Facebook'  },
//   { icon: FaInstagram, url: 'https://www.instagram.com/sifatullahfahad/',            name: 'Instagram' },
// ];

export default function Hero() {
  const [wordIndex,   setWordIndex]   = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting,  setIsDeleting]  = useState(false);
  const [mounted,     setMounted]     = useState(false);

  // Hydration safe
  useEffect(() => { setMounted(true); }, []);

  // Typewriter
  useEffect(() => {
    if (!mounted) return;

    const currentWord = WORDS[wordIndex];
    const atEnd   = displayText === currentWord;
    const atStart = displayText === '';

    const speed = isDeleting
      ? atStart  ? 150 : 50
      : atEnd    ? 2000 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (atEnd) { setIsDeleting(true); return; }
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      } else {
        if (atStart) {
          setIsDeleting(false);
          setWordIndex(prev => (prev + 1) % WORDS.length);
          return;
        }
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex, mounted]);

  if (!mounted) return null;

  const activeWord  = WORDS[wordIndex];
  const activeColor = WORD_COLORS[activeWord] ?? 'text-white';

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full bg-[#060112] overflow-hidden flex items-center justify-center pt-28 md:pt-36 pb-16"
    >
      {/* ── Keyframe styles ── */}
      <style>{`
        @keyframes rotateCW  { to { transform: rotate(360deg);  } }
        @keyframes rotateCCW { to { transform: rotate(-360deg); } }
        .spin-cw  { animation: rotateCW  25s linear infinite; }
        .spin-ccw { animation: rotateCCW 20s linear infinite; }
      `}</style>

      {/* ── Grid background ── */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundSize: '50px 50px',
          backgroundImage: `
            linear-gradient(to right,  rgba(129,75,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(129,75,255,0.08) 1px, transparent 1px)
          `,
        }}
      />

      {/* ── Glow accents ── */}
      <div aria-hidden className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)' }} />
      <div aria-hidden className="absolute bottom-[-10%] left-[-10%] w-[350px] md:w-[650px] h-[350px] md:h-[650px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 60%)' }} />
      <div aria-hidden className="absolute bottom-[10%] left-[30%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] rounded-full pointer-events-none z-0 hidden lg:block"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.14) 0%, transparent 65%)' }} />

      {/* ── Main layout ── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full">

        {/* LEFT — text */}
        <div className="flex-1 space-y-5 md:space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">

          <h1 className="text-3xl sm:text-4xl md:text-[3.5rem] lg:text-[4rem] font-extrabold tracking-tight leading-[1.15] md:leading-[1.12] text-white">
            Building Digital<br />
            <span className="bg-gradient-to-r from-[#814bff] via-[#e2378f] to-[#f97316] bg-clip-text text-transparent">
              Experiences<br />
            </span>
            That Matter
          </h1>

          {/* Typewriter */}
          <div className="text-lg sm:text-xl md:text-2xl text-gray-300 font-medium h-8 md:h-10 flex justify-center lg:justify-start items-center">
            <span>I am a&nbsp;</span>
            <span className={`font-bold transition-colors duration-500 ${activeColor}`}>
              {displayText}
              <span className="animate-pulse ml-0.5 text-white">|</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-400 font-medium px-2 lg:px-0">
            Currently at{' '}
            <Link
              href="https://exprovia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 font-semibold hover:underline"
            >
              Experivia
            </Link>{' '}
            — crafting production-grade apps
          </p>

          <p className="text-[#22c55e] text-sm sm:text-base font-semibold tracking-wide px-2 lg:px-0">
            Turning ideas into scalable digital products.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 pt-2 md:pt-4 w-full px-4 sm:px-0">
            
          
              <span className="bg-[#a855f7] hover:bg-[#c084fc] text-white flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-3.5 rounded-xl text-sm md:text-base font-bold tracking-wide transition-all shadow-lg shadow-[#a855f7]/30 hover:-translate-y-0.5 w-full sm:w-auto">
                <FaEye className="w-5 h-5 animate-pulse" aria-hidden />
                View My Work
              </span>
           
          </div>

          
          {/* <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 pt-4 md:pt-6 text-gray-500">
            {SOCIAL_LINKS.map(({ icon: Icon, url, name }) => (
              <Link
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-300 p-2"
                title={name}
                aria-label={name}
              >
                <Icon className="w-5 h-5" />
              </Link>
            ))}
            <span className="text-xs font-semibold p-2" title="Discord: fahad_5562">
              Discord: fahad_5562
            </span>
          </div> */}

        </div>

        {/* RIGHT — profile image + rings */}
        <div className="flex-1 flex justify-center items-center relative w-full select-none mt-8 lg:mt-0">

          {/* Ping dots */}
          <div aria-hidden className="hidden sm:block absolute top-[5%] left-[5%] w-2 h-2 bg-purple-500 rounded-full opacity-70 animate-ping" />
          <div aria-hidden className="hidden sm:block absolute bottom-[5%] right-[5%] w-2 h-2 bg-pink-500 rounded-full opacity-70 animate-ping" style={{ animationDelay: '1.5s' }} />

          <div className="relative w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] md:w-[360px] md:h-[360px] flex items-center justify-center">

            {/* Glow blur */}
            <div aria-hidden className="absolute inset-4 sm:inset-8 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-xl sm:blur-2xl z-0" />

            {/* Ring 1 */}
            <div aria-hidden className="absolute inset-0 spin-cw z-[1] pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stopColor="#814bff" />
                    <stop offset="100%" stopColor="#e2378f" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="48" stroke="url(#grad1)" strokeWidth="1.2" strokeDasharray="5,4" fill="none" opacity="0.85" />
              </svg>
            </div>

            {/* Ring 2 */}
            <div aria-hidden className="absolute inset-3 sm:inset-4 spin-ccw z-[1] pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#2563eb" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="46" stroke="url(#grad2)" strokeWidth="1" strokeDasharray="8,5" fill="none" opacity="0.65" />
              </svg>
            </div>

            {/* Profile image */}
            <div className="relative w-[190px] h-[190px] sm:w-[230px] sm:h-[230px] md:w-[270px] md:h-[270px] rounded-full p-1.5 bg-gradient-to-tr from-[#814bff]/40 via-[#e2378f]/30 to-transparent z-10 shadow-2xl">
              <div className="relative w-full h-full rounded-full bg-[#060112] overflow-hidden border border-white/20">
                <Image
                  src="https://res.cloudinary.com/dsga4gyw9/image/upload/v1775988954/aar8witu94exzyxbxfd6.jpg"
                  alt="Md Sefat Ullah Fahad"
                  fill
                  sizes="(max-width: 640px) 190px, (max-width: 768px) 230px, 270px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            {/* Pulse dots */}
            <div aria-hidden className="absolute top-[8%] right-[12%] w-2 sm:w-3 h-2 sm:h-3 bg-pink-500 rounded-full border border-white/50 shadow-[0_0_10px_#e2378f] animate-pulse z-20" />
            <div aria-hidden className="absolute bottom-[20%] left-[5%] w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 bg-purple-500 rounded-full border border-white/50 shadow-[0_0_10px_#814bff] animate-pulse z-20" />
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div aria-hidden className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 opacity-60 flex-col items-center gap-2 text-gray-500">
        <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold">Scroll</span>
        <div className="w-1 h-1 bg-white/80 rounded-full animate-bounce" />
      </div>
    </section>
  );
}