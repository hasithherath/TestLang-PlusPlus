package com.testlang.api;

/**
 * Request DTO for POST /api/run
 */
public class RunRequest {
    private String generatedJava;
    
    public RunRequest() {}
    
    public RunRequest(String generatedJava) {
        this.generatedJava = generatedJava;
    }
    
    public String getGeneratedJava() {
        return generatedJava;
    }
    
    public void setGeneratedJava(String generatedJava) {
        this.generatedJava = generatedJava;
    }
}
