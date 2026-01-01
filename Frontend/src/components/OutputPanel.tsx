import React, { useEffect, useState, useRef } from 'react';
import { Code, CheckCircle2, XCircle, AlertCircle, Copy, Check, Loader2 } from 'lucide-react';
import gsap from 'gsap';
import { CompileResponse, ExecuteResponse, TabType, LoadingOperation, LOADING_MESSAGES } from '../types/compiler';

interface OutputPanelProps {
  compileResult: CompileResponse | null;
  executeResult: ExecuteResponse | null;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  loadingOperation: LoadingOperation;
}
export function OutputPanel({
  compileResult,
  executeResult,
  activeTab,
  onTabChange,
  loadingOperation
}: OutputPanelProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [prevTab, setPrevTab] = useState(activeTab);
  const [copied, setCopied] = useState(false);
  // Animate tab switching
  useEffect(() => {
    if (prevTab !== activeTab && contentRef.current) {
      const tl = gsap.timeline();
      tl.to(contentRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        ease: 'power2.in'
      }).set(contentRef.current, {
        y: 20
      }).to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
        delay: 0.1
      });
      setPrevTab(activeTab);
    }
  }, [activeTab, prevTab]);
  // Animate new results
  useEffect(() => {
    if ((compileResult || executeResult) && contentRef.current) {
      gsap.fromTo(contentRef.current, {
        scale: 0.98,
        opacity: 0
      }, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: 'back.out(1.2)'
      });
    }
  }, [compileResult, executeResult]);
  const handleCopy = () => {
    if (compileResult?.generatedCode) {
      navigator.clipboard.writeText(compileResult.generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return <div className="h-full flex flex-col glass-panel rounded-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-[#16213e]/50">
        <button onClick={() => onTabChange('generated')} className={`flex-1 py-4 px-6 text-sm font-semibold font-heading transition-all relative ${activeTab === 'generated' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          <div className="flex items-center justify-center gap-2">
            <Code className="w-4 h-4" />
            &lt;/&gt; Generated Java
          </div>
          {activeTab === 'generated' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary-start to-primary-end" />}
        </button>
        <button onClick={() => onTabChange('results')} className={`flex-1 py-4 px-6 text-sm font-semibold font-heading transition-all relative ${activeTab === 'results' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            📊 Test Results
          </div>
          {activeTab === 'results' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent-green to-emerald-600" />}
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto p-6 bg-[#1a1a2e]/50 relative">
        <div ref={contentRef} className="h-full">
          {/* Loading State - reusable for compile and run operations */}
          {loadingOperation ? (
            <div className="flex flex-col items-center justify-center h-full">
              <Loader2 className="w-12 h-12 text-primary-start animate-spin mb-6" />
              <h3 className="text-xl font-bold text-gray-300 mb-2">
                {LOADING_MESSAGES[loadingOperation]}
              </h3>
              <p className="text-gray-500 text-sm">Please wait...</p>
            </div>
          ) : activeTab === 'generated' ? <div className="h-full">
              {compileResult ? compileResult.success ? <div className="relative">
                    <button onClick={handleCopy} className="absolute top-2 right-2 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex items-center gap-2 text-sm text-white">
                      {copied ? <>
                          <Check className="w-4 h-4" />
                          Copied!
                        </> : <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>}
                    </button>
                    <pre className="font-mono text-sm text-gray-300 whitespace-pre-wrap pt-12">
                      {compileResult.generatedCode}
                    </pre>
                  </div> : <div className="flex flex-col items-center justify-center h-full text-accent-red">
                    <AlertCircle className="w-12 h-12 mb-4 opacity-80" />
                    <h3 className="text-xl font-bold mb-2">
                      Compilation Failed
                    </h3>
                    <p className="text-center opacity-80">
                      {compileResult.error}
                    </p>
                  </div> : <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <Code className="w-16 h-16 mb-6 opacity-20" />
                  <h3 className="text-xl font-bold mb-2 text-gray-400">
                    Welcome to TestLang++ IDE! 👋
                  </h3>
                  <p className="text-center mb-4">
                    Click{' '}
                    <strong className="text-primary-start">🔨 Compile</strong>{' '}
                    to generate Java code
                  </p>
                  <p className="text-center text-sm">
                    or press{' '}
                    <kbd className="px-2 py-1 bg-white/10 rounded">
                      Ctrl+Enter
                    </kbd>
                  </p>
                </div>}
            </div> : <div className="h-full">
              {executeResult ? executeResult.success ? <div className="space-y-3">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                      <h3 className="text-lg font-bold text-white">
                        Execution Summary
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-mono border border-green-500/30">
                        {executeResult.results?.filter(r => r.passed).length}{' '}
                        / {executeResult.results?.length} PASSED
                      </span>
                    </div>
                    {executeResult.results?.map((result, idx) => <div key={idx} className={`p-4 rounded-lg border ${result.passed ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'} transition-all hover:scale-[1.01]`}>
                        <div className="flex items-start gap-3">
                          {result.passed ? <CheckCircle2 className="w-5 h-5 text-accent-green mt-0.5" /> : <XCircle className="w-5 h-5 text-accent-red mt-0.5" />}
                          <div>
                            <p className={`font-mono font-semibold ${result.passed ? 'text-green-400' : 'text-red-400'}`}>
                              {result.testName}
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                              {result.message}
                            </p>
                          </div>
                        </div>
                      </div>)}
                  </div> : <div className="flex flex-col items-center justify-center h-full text-accent-red">
                    <AlertCircle className="w-12 h-12 mb-4 opacity-80" />
                    <h3 className="text-xl font-bold mb-2">Execution Error</h3>
                    <p className="text-center opacity-80">
                      {executeResult.error}
                    </p>
                  </div> : <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <CheckCircle2 className="w-16 h-16 mb-6 opacity-20" />
                  <h3 className="text-xl font-bold mb-2 text-gray-400">
                    Ready to Run Tests! 🚀
                  </h3>
                  <p className="text-center mb-4">
                    Click{' '}
                    <strong className="text-emerald-500">▶️ Run Tests</strong>{' '}
                    to execute your tests
                  </p>
                  <p className="text-center text-sm">
                    or press{' '}
                    <kbd className="px-2 py-1 bg-white/10 rounded">
                      Ctrl+Shift+Enter
                    </kbd>
                  </p>
                </div>}
            </div>}
        </div>
      </div>
    </div>;
}