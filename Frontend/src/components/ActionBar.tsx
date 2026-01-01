import { LoadingOperation } from '../types/compiler';

interface ActionBarProps {
  onCompile: () => void;
  onRunTests: () => void;
  onLoadExample: () => void;
  onDownloadJava: () => void;
  hasGeneratedCode: boolean;
  loadingOperation: LoadingOperation;
}

export function ActionBar({
  onCompile,
  onRunTests,
  onLoadExample,
  onDownloadJava,
  hasGeneratedCode,
  loadingOperation
}: ActionBarProps) {
  const isOperationInProgress = loadingOperation !== null;
  const isCompiling = loadingOperation === 'compile';
  const isRunning = loadingOperation === 'run';

  return (
    <nav className="action-bar" role="toolbar" aria-label="Code actions">
      <div className="action-bar-container">
        <button
          type="button"
          className="action-btn action-btn-compile"
          onClick={onCompile}
          disabled={isOperationInProgress}
          aria-busy={isCompiling}
        >
          {isCompiling ? (
            <>
              <span className="action-btn-spinner" aria-hidden="true" />
              <span className="action-btn-label">Compiling...</span>
            </>
          ) : (
            <>
              <span className="action-btn-icon" aria-hidden="true">🔨</span>
              <span className="action-btn-label">Compile Code</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="action-btn action-btn-run"
          onClick={onRunTests}
          disabled={isOperationInProgress}
          aria-busy={isRunning}
        >
          {isRunning ? (
            <>
              <span className="action-btn-spinner" aria-hidden="true" />
              <span className="action-btn-label">Running...</span>
            </>
          ) : (
            <>
              <span className="action-btn-icon" aria-hidden="true">▶</span>
              <span className="action-btn-label">Run Tests</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="action-btn action-btn-example"
          onClick={onLoadExample}
          disabled={isOperationInProgress}
        >
          <span className="action-btn-icon" aria-hidden="true">📄</span>
          <span className="action-btn-label">Load Example</span>
        </button>

        <button
          type="button"
          className="action-btn action-btn-download"
          onClick={onDownloadJava}
          disabled={isOperationInProgress || !hasGeneratedCode}
          aria-disabled={!hasGeneratedCode}
          title={!hasGeneratedCode ? 'Compile code first to enable download' : 'Download generated Java file'}
        >
          <span className="action-btn-icon" aria-hidden="true">💾</span>
          <span className="action-btn-label">Download Java</span>
        </button>
      </div>
    </nav>
  );
}
