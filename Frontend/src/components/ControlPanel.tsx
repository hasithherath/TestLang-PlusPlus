import React, { useEffect, useRef } from 'react';
import { Play, Hammer, FileCode2, Loader2, Download } from 'lucide-react';
import gsap from 'gsap';
interface ControlPanelProps {
  onCompile: () => void;
  onRun: () => void;
  onLoadExample: () => void;
  onDownload: () => void;
  isCompiling: boolean;
  isRunning: boolean;
  hasGeneratedCode: boolean;
}
export function ControlPanel({
  onCompile,
  onRun,
  onLoadExample,
  onDownload,
  isCompiling,
  isRunning,
  hasGeneratedCode
}: ControlPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.control-btn', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.6,
        ease: 'power2.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);
  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.disabled) {
      gsap.to(e.currentTarget, {
        scale: 1.05,
        boxShadow: '0 0 20px rgba(118, 75, 162, 0.4)',
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      boxShadow: 'none',
      duration: 0.3,
      ease: 'power2.out'
    });
  };
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.disabled) {
      gsap.to(e.currentTarget, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
    }
  };
  const isLoading = isCompiling || isRunning;
  return <div ref={containerRef} className="flex flex-wrap gap-4 mt-4 p-4 glass-panel rounded-xl border-t border-white/10">
      <button onClick={e => {
      handleClick(e);
      onCompile();
    }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} disabled={isLoading} className="control-btn flex-1 min-w-[140px] py-3 px-6 rounded-lg bg-gradient-to-r from-primary-start to-primary-end text-white font-semibold font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
        {isCompiling ? <Loader2 className="w-5 h-5 animate-spin" /> : <Hammer className="w-5 h-5" />}
        {isCompiling ? 'Compiling...' : '🔨 Compile'}
      </button>

      <button onClick={e => {
      handleClick(e);
      onRun();
    }} onMouseEnter={e => {
      if (!e.currentTarget.disabled) {
        gsap.to(e.currentTarget, {
          scale: 1.05,
          boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)',
          duration: 0.3
        });
      }
    }} onMouseLeave={handleMouseLeave} disabled={isLoading} className="control-btn flex-1 min-w-[140px] py-3 px-6 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-700 text-white font-semibold font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
        {isRunning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
        {isRunning ? 'Running...' : '▶️ Run Tests'}
      </button>

      <button onClick={e => {
      handleClick(e);
      onLoadExample();
    }} onMouseEnter={e => {
      if (!e.currentTarget.disabled) {
        gsap.to(e.currentTarget, {
          scale: 1.05,
          boxShadow: '0 0 20px rgba(0, 217, 255, 0.3)',
          duration: 0.3
        });
      }
    }} onMouseLeave={handleMouseLeave} disabled={isLoading} className="control-btn flex-1 min-w-[140px] py-3 px-6 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
        <FileCode2 className="w-5 h-5" />
        📄 Load Example
      </button>

      <button onClick={e => {
      handleClick(e);
      onDownload();
    }} onMouseEnter={e => {
      if (!e.currentTarget.disabled) {
        gsap.to(e.currentTarget, {
          scale: 1.05,
          boxShadow: '0 0 20px rgba(255, 159, 64, 0.3)',
          duration: 0.3
        });
      }
    }} onMouseLeave={handleMouseLeave} disabled={!hasGeneratedCode || isLoading} className="control-btn flex-1 min-w-[140px] py-3 px-6 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 text-white font-semibold font-heading flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
        <Download className="w-5 h-5" />
        💾 Download Java
      </button>
    </div>;
}