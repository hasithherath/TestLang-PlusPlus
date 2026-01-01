package com.testlang.api;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

/**
 * Response DTO for POST /api/run
 * 
 * Success: { success: true, results: { passed: number, failed: number, logs: string[] } }
 * Error:   { success: false, error: { message: string } }
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class RunResponse {
    private boolean success;
    private TestResults results;
    private RunError error;
    
    public RunResponse() {}
    
    // Static factory methods
    public static RunResponse success(int passed, int failed, List<String> logs) {
        RunResponse response = new RunResponse();
        response.success = true;
        response.results = new TestResults(passed, failed, logs);
        return response;
    }
    
    public static RunResponse error(String message) {
        RunResponse response = new RunResponse();
        response.success = false;
        response.error = new RunError(message);
        return response;
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public TestResults getResults() {
        return results;
    }
    
    public void setResults(TestResults results) {
        this.results = results;
    }
    
    public RunError getError() {
        return error;
    }
    
    public void setError(RunError error) {
        this.error = error;
    }
    
    /**
     * Test execution results
     */
    public static class TestResults {
        private int passed;
        private int failed;
        private List<String> logs;
        
        public TestResults() {}
        
        public TestResults(int passed, int failed, List<String> logs) {
            this.passed = passed;
            this.failed = failed;
            this.logs = logs;
        }
        
        public int getPassed() {
            return passed;
        }
        
        public void setPassed(int passed) {
            this.passed = passed;
        }
        
        public int getFailed() {
            return failed;
        }
        
        public void setFailed(int failed) {
            this.failed = failed;
        }
        
        public List<String> getLogs() {
            return logs;
        }
        
        public void setLogs(List<String> logs) {
            this.logs = logs;
        }
    }
    
    /**
     * Error details
     */
    public static class RunError {
        private String message;
        
        public RunError() {}
        
        public RunError(String message) {
            this.message = message;
        }
        
        public String getMessage() {
            return message;
        }
        
        public void setMessage(String message) {
            this.message = message;
        }
    }
}
