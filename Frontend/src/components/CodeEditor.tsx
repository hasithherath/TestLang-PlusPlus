import React from 'react';
import Editor from '@monaco-editor/react';
import { ControlPanel } from './ControlPanel';
interface CodeEditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  onCompile: () => void;
  onRun: () => void;
  onLoadExample: () => void;
  onDownload: () => void;
  isCompiling: boolean;
  isRunning: boolean;
  hasGeneratedCode: boolean;
}
export function CodeEditor({
  code,
  onChange,
  onCompile,
  onRun,
  onLoadExample,
  onDownload,
  isCompiling,
  isRunning,
  hasGeneratedCode
}: CodeEditorProps) {
  return <div className="h-full flex flex-col">
      <div className="flex-1 glass-panel rounded-xl overflow-hidden shadow-2xl relative group">
        <div className="absolute top-0 left-0 w-full h-8 bg-[#1e1e1e] flex items-center px-4 border-b border-white/5 z-10">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <span className="ml-4 text-xs text-gray-500 font-mono">main.tl</span>
        </div>
        <div className="pt-8 h-full">
          <Editor height="100%" defaultLanguage="java" theme="vs-dark" value={code} onChange={onChange} options={{
          minimap: {
            enabled: false
          },
          fontSize: 14,
          fontFamily: 'Fira Code',
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          readOnly: false,
          automaticLayout: true,
          padding: {
            top: 16,
            bottom: 16
          }
        }} />
        </div>

        {/* Subtle glow effect on hover */}
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 group-hover:ring-primary-start/30 transition-all duration-500 pointer-events-none" />
      </div>

      <ControlPanel onCompile={onCompile} onRun={onRun} onLoadExample={onLoadExample} onDownload={onDownload} isCompiling={isCompiling} isRunning={isRunning} hasGeneratedCode={hasGeneratedCode} />
    </div>;
}