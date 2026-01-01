import React from 'react';
import { CheckCircle, XCircle, FileCode } from 'lucide-react';
interface StatusBarProps {
  isConnected: boolean;
  lineCount: number;
  testCount: number;
}
export function StatusBar({
  isConnected,
  lineCount,
  testCount
}: StatusBarProps) {
  return <footer className="sticky bottom-0 w-full bg-[#16213e] border-t border-white/10 px-6 py-3 flex items-center justify-between text-sm font-mono z-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          {isConnected ? <>
              <CheckCircle className="w-4 h-4 text-accent-green" />
              <span className="text-accent-green">✓ Ready</span>
            </> : <>
              <XCircle className="w-4 h-4 text-accent-red" />
              <span className="text-accent-red">⛔ Disconnected</span>
            </>}
        </div>

        <div className="flex items-center gap-2 text-gray-400">
          <FileCode className="w-4 h-4" />
          <span>Lines: {lineCount}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-400">
          <span>Tests: {testCount}</span>
        </div>
      </div>

      <div className="flex items-center gap-6 text-gray-400">
        <span>
          Language:{' '}
          <span className="text-primary-start font-semibold">TestLang++</span>
        </span>
        <span className="hidden md:inline">
          Shortcuts:{' '}
          <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs">
            Ctrl+Enter
          </kbd>{' '}
          Compile |{' '}
          <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs">
            Ctrl+Shift+Enter
          </kbd>{' '}
          Run
        </span>
      </div>
    </footer>;
}