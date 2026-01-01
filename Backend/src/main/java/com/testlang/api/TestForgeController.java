package com.testlang.api;

import com.testlang.CompilerService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class TestForgeController {
    
    private final CompilerService compilerService;
    
    public TestForgeController(CompilerService compilerService) {
        this.compilerService = compilerService;
    }
    
    /**
     * POST /api/compile
     * Compiles TestLang++ source code into Java test code
     */
    @PostMapping("/compile")
    public ResponseEntity<CompileResponse> compile(@RequestBody CompileRequest request) {
        try {
            if (request.getSource() == null || request.getSource().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(
                    CompileResponse.error("Source code cannot be empty", null)
                );
            }
            
            CompileResponse response = compilerService.compile(request.getSource());
            
            if (response.isSuccess()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.badRequest().body(response);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                CompileResponse.error("Internal compiler error: " + e.getMessage(), null)
            );
        }
    }
    
    /**
     * POST /api/run
     * Executes generated Java test code and returns results
     */
    @PostMapping("/run")
    public ResponseEntity<RunResponse> run(@RequestBody RunRequest request) {
        try {
            String code = request.getGeneratedJava();
            
            if (code == null || code.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(
                    RunResponse.error("Generated Java code cannot be empty")
                );
            }
            
            // Debug: log received code details
            System.out.println("=== RECEIVED CODE FOR /api/run ===");
            System.out.println("Code length: " + code.length());
            System.out.println("First 500 chars:");
            System.out.println(code.substring(0, Math.min(500, code.length())));
            System.out.println("=== END RECEIVED CODE ===");
            
            RunResponse response = compilerService.runTests(code);
            
            if (response.isSuccess()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                RunResponse.error("Failed to execute tests: " + e.getMessage())
            );
        }
    }
    
    /**
     * GET /api/health
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("{\"status\": \"ok\", \"service\": \"TestForge Compiler\"}");
    }
}
