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
  return <header ref={headerRef} className="relative sticky top-0 z-10 flex flex-col items-center justify-between w-full px-8 py-6 shadow-lg md:flex-row bg-gradient-to-r from-primary-start to-primary-end">
      <div className="flex flex-col items-center md:items-start">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg shadow-lg bg-white/10 backdrop-blur-sm">
            <Terminal className="w-6 h-6 text-white" />
          </div>
          <h1 ref={titleRef} className="text-3xl font-bold tracking-tight text-white md:text-4xl font-heading">
            🚀 TestLang Studio <span className="font-normal">Web IDE</span>
          </h1>
        </div>
        <p ref={subtitleRef} className="font-sans text-sm tracking-wide text-white/80 md:text-base">
          Write, compile, and execute API tests in your browser
        </p>
      </div>

      {/* Navigation Links */}
      <nav ref={navRef} className="flex items-center gap-6 mt-4 md:mt-0">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors text-white/80 hover:text-white">
          <Github className="w-5 h-5" />
          <span className="hidden md:inline">GitHub</span>
        </a>
        <a href="#docs" className="flex items-center gap-2 transition-colors text-white/80 hover:text-white">
          <BookOpen className="w-5 h-5" />
          <span className="hidden md:inline">Docs</span>
        </a>
        <a href="#examples" className="flex items-center gap-2 transition-colors text-white/80 hover:text-white">
          <FileText className="w-5 h-5" />
          <span className="hidden md:inline">Examples</span>
        </a>
        <a href="#about" className="flex items-center gap-2 transition-colors text-white/80 hover:text-white">
          <Info className="w-5 h-5" />
          <span className="hidden md:inline">About</span>
        </a>
      </nav>
    </header>;
}