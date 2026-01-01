package com.testlang.api;

/**
 * Request DTO for POST /api/compile
 */
public class CompileRequest {
    private String source;
    
    public CompileRequest() {}
    
    public CompileRequest(String source) {
        this.source = source;
    }
    
    public String getSource() {
        return source;
    }
    
    public void setSource(String source) {
        this.source = source;
    }
}
