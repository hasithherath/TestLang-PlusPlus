package com.testlang.api;

import com.fasterxml.jackson.annotation.JsonInclude;

/**
 * Response DTO for POST /api/compile
 * 
 * Success: { success: true, generatedJava: string, testCount: number }
 * Error:   { success: false, error: { message: string, line?: number } }
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CompileResponse {
    private boolean success;
    private String generatedJava;
    private Integer testCount;
    private CompileError error;
    
    public CompileResponse() {}
    
    // Static factory methods
    public static CompileResponse success(String generatedJava, int testCount) {
        CompileResponse response = new CompileResponse();
        response.success = true;
        response.generatedJava = generatedJava;
        response.testCount = testCount;
        return response;
    }
    
    public static CompileResponse error(String message, Integer line) {
        CompileResponse response = new CompileResponse();
        response.success = false;
        response.error = new CompileError(message, line);
        return response;
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getGeneratedJava() {
        return generatedJava;
    }
    
    public void setGeneratedJava(String generatedJava) {
        this.generatedJava = generatedJava;
    }
    
    public Integer getTestCount() {
        return testCount;
    }
    
    public void setTestCount(Integer testCount) {
        this.testCount = testCount;
    }
    
    public CompileError getError() {
        return error;
    }
    
    public void setError(CompileError error) {
        this.error = error;
    }
    
    /**
     * Nested error object
     */
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public static class CompileError {
        private String message;
        private Integer line;
        
        public CompileError() {}
        
        public CompileError(String message, Integer line) {
            this.message = message;
            this.line = line;
        }
        
        public String getMessage() {
            return message;
        }
        
        public void setMessage(String message) {
            this.message = message;
        }
        
        public Integer getLine() {
            return line;
        }
        
        public void setLine(Integer line) {
            this.line = line;
        }
    }
}
