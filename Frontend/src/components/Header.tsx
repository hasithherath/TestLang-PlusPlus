import React, { useEffect, useRef } from 'react';
import { Terminal, Github, BookOpen, FileText, Info } from 'lucide-react';
import gsap from 'gsap';
export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
      gsap.from(titleRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'back.out(1.7)'
      });
      gsap.from(subtitleRef.current, {
        y: 10,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: 'power2.out'
      });
      gsap.from(navRef.current, {
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'power2.out'
      });
    });
    return () => ctx.revert();
  }, []);
  return <header ref={headerRef} className="w-full py-6 px-8 flex flex-col md:flex-row items-center justify-between relative z-10 sticky top-0 bg-gradient-to-r from-primary-start to-primary-end shadow-lg">
      <div className="flex flex-col items-center md:items-start">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg">
            <Terminal className="w-6 h-6 text-white" />
          </div>
          <h1 ref={titleRef} className="text-3xl md:text-4xl font-bold font-heading tracking-tight text-white">
            🚀 TestLang++ <span className="font-normal">Web IDE</span>
          </h1>
        </div>
        <p ref={subtitleRef} className="text-white/80 font-sans text-sm md:text-base tracking-wide">
          Write, compile, and execute API tests in your browser
        </p>
      </div>

      {/* Navigation Links */}
      <nav ref={navRef} className="flex items-center gap-6 mt-4 md:mt-0">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <Github className="w-5 h-5" />
          <span className="hidden md:inline">GitHub</span>
        </a>
        <a href="#docs" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <BookOpen className="w-5 h-5" />
          <span className="hidden md:inline">Docs</span>
        </a>
        <a href="#examples" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <FileText className="w-5 h-5" />
          <span className="hidden md:inline">Examples</span>
        </a>
        <a href="#about" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <Info className="w-5 h-5" />
          <span className="hidden md:inline">About</span>
        </a>
      </nav>
    </header>;
}