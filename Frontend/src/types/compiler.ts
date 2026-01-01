export interface CompileRequest {
  code: string;
}
export interface CompileResponse {
  success: boolean;
  generatedCode?: string;
  testCount?: number;
  error?: string | null;
}
export interface TestResult {
  testName: string;
  passed: boolean;
  message?: string;
}
export interface ExecuteResponse {
  success: boolean;
  results?: TestResult[];
  error?: string | null;
}
export type TabType = 'generated' | 'results';

// Loading state types - reusable for compile, run tests, etc.
export type LoadingOperation = 'compile' | 'run' | null;

export interface LoadingState {
  isLoading: boolean;
  operation: LoadingOperation;
  message: string;
}

export const LOADING_MESSAGES: Record<Exclude<LoadingOperation, null>, string> = {
  compile: '⏳ Compiling your code...',
  run: '⏳ Running your tests...'
};