import React, { useEffect, useState, useRef, createElement } from 'react';
import gsap from 'gsap';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { ActionBar } from './components/ActionBar';
import { OutputPanel } from './components/OutputPanel';
import { StatusBar } from './components/StatusBar';
import { useCompiler } from './hooks/useCompiler';
import { TabType, LoadingOperation } from './types/compiler';
const DEFAULT_CODE = `config {
  base_url = "http://localhost:8080";
}

let userId = 42;

test GetUser {
  GET "/api/users/$userId";
  expect status = 200;
  expect body contains "John Doe";
}

test LoginUser {
  POST "/api/login" {
    body = "{\\"username\\":\\"admin\\"}";
  };
  expect status = 200;
  expect body contains "token";
}`;
export function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [activeTab, setActiveTab] = useState<TabType>('generated');
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const {
    isCompiling,
    isRunning,
    compileResult,
    executeResult,
    compileCode,
    runTests
  } = useCompiler();

  // Derive loading operation for reusable loading state
  const loadingOperation: LoadingOperation = isCompiling ? 'compile' : isRunning ? 'run' : null;

  // Calculate line count and test count
  const lineCount = code.split('\n').length;
  const testCount = (code.match(/test\s+\w+\s*{/g) || []).length;
  // Initial Page Load Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftPanelRef.current, {
        x: -50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out'
      });
      gsap.from(rightPanelRef.current, {
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Enter or Cmd+Enter - Compile
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleCompile();
      }
      // Ctrl+Shift+Enter or Cmd+Shift+Enter - Run
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code]);
  const handleCompile = async () => {
    setActiveTab('generated');
    await compileCode(code);
  };
  const handleRun = async () => {
    setActiveTab('results');
    // Don't pass code - let useCompiler use the compiled generatedCode
    await runTests();
  };
  const handleLoadExample = () => {
    // Animate editor flash
    gsap.to('.monaco-editor', {
      opacity: 0.5,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
    setCode(DEFAULT_CODE);
  };
  const handleDownload = () => {
    if (compileResult?.generatedCode) {
      const blob = new Blob([compileResult.generatedCode], {
        type: 'text/plain'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'GeneratedTest.java';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };
  return <div className="flex flex-col min-h-screen overflow-hidden font-sans bg-background text-text-primary selection:bg-primary-start/30 selection:text-white">
      <Header />

      <main className="flex-1 p-4 md:p-8 pt-4 max-w-[1920px] mx-auto w-full">
        <div className="flex flex-col gap-4 h-[calc(100vh-180px)]">
          {/* Action Bar - Horizontal bar above panels */}
          <ActionBar
            onCompile={handleCompile}
            onRunTests={handleRun}
            onLoadExample={handleLoadExample}
            onDownloadJava={handleDownload}
            hasGeneratedCode={!!compileResult?.generatedCode}
            loadingOperation={loadingOperation}
          />

          {/* Bottom Row - Editor and Output Panels */}
          <div className="flex flex-col flex-1 min-h-0 gap-6 lg:flex-row">
            {/* Left Panel - Editor */}
            <div ref={leftPanelRef} className="w-full lg:w-[55%] h-full flex flex-col">
              <CodeEditor code={code} onChange={val => setCode(val || '')} onCompile={handleCompile} onRun={handleRun} onLoadExample={handleLoadExample} onDownload={handleDownload} isCompiling={isCompiling} isRunning={isRunning} hasGeneratedCode={!!compileResult?.generatedCode} />
            </div>

            {/* Right Panel - Output */}
            <div ref={rightPanelRef} className="w-full lg:w-[45%] h-full">
              <OutputPanel compileResult={compileResult} executeResult={executeResult} activeTab={activeTab} onTabChange={setActiveTab} loadingOperation={loadingOperation} />
            </div>
          </div>
        </div>
      </main>

      <StatusBar isConnected={true} lineCount={lineCount} testCount={testCount} />

      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-20">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-end/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[120px] animate-pulse-slow" style={{
        animationDelay: '1.5s'
      }} />
      </div>
    </div>;
}