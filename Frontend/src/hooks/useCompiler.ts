import { useState } from 'react';
import { CompileResponse, ExecuteResponse } from '../types/compiler';

// Mock API for demonstration if backend is not reachable
// In a real scenario, you would use axios or fetch
const MOCK_DELAY = 1500;
export function useCompiler() {
  const [isCompiling, setIsCompiling] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [compileResult, setCompileResult] = useState<CompileResponse | null>(null);
  const [executeResult, setExecuteResult] = useState<ExecuteResponse | null>(null);
  const compileCode = async (code: string) => {
    setIsCompiling(true);
    setCompileResult(null);
    try {
      // Replace with actual API call:
      // const response = await axios.post('http://localhost:8080/api/compiler/compile', { code });
      // setCompileResult(response.data);

      // Simulating API call for demo purposes
      await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));

      // Mock success response
      setCompileResult({
        success: true,
        generatedCode: `package com.testlang.generated;

import org.junit.jupiter.api.Test;
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

public class GeneratedTest {

    @Test
    public void testGetUser() {
        given()
            .baseUri("http://localhost:8080")
        .when()
            .get("/api/users/42")
        .then()
            .statusCode(200)
            .body(containsString("John Doe"));
    }
    
    @Test
    public void testUpdateUser() {
        given()
            .baseUri("http://localhost:8080")
            .body("{\\"role\\":\\"ADMIN\\"}")
        .when()
            .put("/api/users/42")
        .then()
            .statusCode(200)
            .body(containsString("updated"));
    }
}`
      });
    } catch (error) {
      setCompileResult({
        success: false,
        error: 'Failed to connect to compiler service. Please ensure backend is running on port 8080.'
      });
    } finally {
      setIsCompiling(false);
    }
  };
  const runTests = async (code: string) => {
    setIsRunning(true);
    setExecuteResult(null);
    try {
      // Replace with actual API call:
      // const response = await axios.post('http://localhost:8080/api/compiler/execute', { code });
      // setExecuteResult(response.data);

      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
      setExecuteResult({
        success: true,
        results: [{
          testName: 'test_GetUser',
          passed: true,
          message: 'PASSED'
        }, {
          testName: 'test_UpdateUser',
          passed: true,
          message: 'PASSED'
        }, {
          testName: 'test_InvalidLogin',
          passed: false,
          message: 'Expected status 401 but got 200'
        }]
      });
    } catch (error) {
      setExecuteResult({
        success: false,
        error: 'Failed to execute tests. Service unavailable.'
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