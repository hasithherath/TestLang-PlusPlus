import { useState } from 'react';
import { CompileResponse, ExecuteResponse, TestResult } from '../types/compiler';
import * as api from '../services/testforgeApi';

export function useCompiler() {
  const [isCompiling, setIsCompiling] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [compileResult, setCompileResult] = useState<CompileResponse | null>(null);
  const [executeResult, setExecuteResult] = useState<ExecuteResponse | null>(null);

  const compileCode = async (code: string) => {
    setIsCompiling(true);
    setCompileResult(null);
    
    try {
      const response = await api.compile(code);
      
      if (api.isCompileSuccess(response)) {
        setCompileResult({
          success: true,
          generatedCode: response.generatedJava,
          testCount: response.testCount
        });
      } else {
        const errorMsg = response.error.line 
          ? `Line ${response.error.line}: ${response.error.message}`
          : response.error.message;
        setCompileResult({
          success: false,
          error: errorMsg
        });
      }
    } catch (error) {
      setCompileResult({
        success: false,
        error: error instanceof Error 
          ? `Connection error: ${error.message}. Is the backend running on port 8080?`
          : 'Failed to connect to compiler service. Please ensure backend is running on port 8080.'
      });
    } finally {
      setIsCompiling(false);
    }
  };

  const runTests = async (generatedCode?: string) => {
    // Use existing compiled code if not provided
    const code = generatedCode || (compileResult?.success ? compileResult.generatedCode : null);
    
    if (!code) {
      setExecuteResult({
        success: false,
        error: 'No compiled code available. Please compile first.'
      });
      return;
    }

    setIsRunning(true);
    setExecuteResult(null);
    
    try {
      const response = await api.runTests(code);
      
      if (api.isRunSuccess(response)) {
        // Transform API response to match existing UI format
        const results: TestResult[] = response.results.logs
          .filter(log => log.startsWith('✅') || log.startsWith('❌'))
          .map(log => {
            const passed = log.startsWith('✅');
            const parts = log.substring(2).split(' - ');
            return {
              testName: parts[0]?.trim() || 'Unknown Test',
              passed,
              message: parts[1]?.trim() || (passed ? 'PASSED' : 'FAILED')
            };
          });
        
        setExecuteResult({
          success: true,
          results: results.length > 0 ? results : [
            { testName: 'All Tests', passed: response.results.failed === 0, message: `${response.results.passed} passed, ${response.results.failed} failed` }
          ]
        });
      } else {
        setExecuteResult({
          success: false,
          error: response.error.message
        });
      }
    } catch (error) {
      setExecuteResult({
        success: false,
        error: error instanceof Error 
          ? `Connection error: ${error.message}`
          : 'Failed to execute tests. Service unavailable.'
      });
    } finally {
      setIsRunning(false);
    }
  };

  return {
    isCompiling,
    isRunning,
    compileResult,
    executeResult,
    compileCode,
    runTests
  };
}