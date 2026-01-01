export interface CompileRequest {
  code: string;
}
export interface CompileResponse {
  success: boolean;
  generatedCode?: string;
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