/**
 * TestForge API Service
 * Handles communication with the Spring Boot backend
 */

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8080/api';

// Request/Response types matching backend DTOs
export interface CompileRequest {
  source: string;
}

export interface CompileError {
  message: string;
  line?: number;
}

export interface CompileSuccessResponse {
  success: true;
  generatedJava: string;
  testCount: number;
}

export interface CompileErrorResponse {
  success: false;
  error: CompileError;
}

export type CompileResponse = CompileSuccessResponse | CompileErrorResponse;

export interface RunRequest {
  generatedJava: string;
}

export interface TestResults {
  passed: number;
  failed: number;
  logs: string[];
}

export interface RunSuccessResponse {
  success: true;
  results: TestResults;
}

export interface RunErrorResponse {
  success: false;
  error: { message: string };
}

export type RunResponse = RunSuccessResponse | RunErrorResponse;

/**
 * API Error class for better error handling
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public line?: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Compile TestLang++ source code
 * POST /api/compile
 */
export async function compile(source: string): Promise<CompileResponse> {
  const response = await fetch(`${API_BASE_URL}/compile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ source } as CompileRequest),
  });

  const data = await response.json();
  
  if (!response.ok && !data.success) {
    // Return error response structure
    return data as CompileErrorResponse;
  }
  
  return data as CompileResponse;
}

/**
 * Run generated Java tests
 * POST /api/run
 */
export async function runTests(generatedJava: string): Promise<RunResponse> {
  const response = await fetch(`${API_BASE_URL}/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ generatedJava } as RunRequest),
  });

  const data = await response.json();
  
  if (!response.ok && !data.success) {
    return data as RunErrorResponse;
  }
  
  return data as RunResponse;
}

/**
 * Health check endpoint
 * GET /api/health
 */
export async function healthCheck(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.ok;
  } catch {
    return false;
  }
}

// Type guards
export function isCompileSuccess(response: CompileResponse): response is CompileSuccessResponse {
  return response.success === true;
}

export function isRunSuccess(response: RunResponse): response is RunSuccessResponse {
  return response.success === true;
}
