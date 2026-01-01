package com.testlang;

import com.testlang.api.CompileResponse;
import com.testlang.api.RunResponse;
import java_cup.runtime.*;
import org.junit.platform.launcher.*;
import org.junit.platform.launcher.core.*;
import org.junit.platform.engine.discovery.*;
import org.junit.platform.engine.TestExecutionResult;
import org.springframework.stereotype.Service;

import javax.tools.*;
import java.io.*;
import java.net.*;
import java.nio.file.*;
import java.util.*;
import java.util.regex.*;

/**
 * Service layer for TestLang++ compilation and test execution
 */
@Service
public class CompilerService {
    
    /**
     * Compiles TestLang++ source code into Java test code
     */
    @SuppressWarnings("deprecation")
    public CompileResponse compile(String source) {
        try {
            // Create a reader from the source string
            StringReader reader = new StringReader(source);
            
            // Lex (Token)
            Lexer lexer = new Lexer(reader);
            
            // Parse (AST building)
            parser p = new parser(lexer);
            TestFile ast = (TestFile) p.parse().value;
            
            if (ast == null) {
                return CompileResponse.error("Failed to parse the input: AST is null", null);
            }
            
            // Generate Java code
            CodeGenerator generator = new CodeGenerator(ast);
            String generatedJava = generator.generate();
            
            int testCount = ast.tests.size();
            
            return CompileResponse.success(generatedJava, testCount);
            
        } catch (Exception e) {
            // Try to extract line number from error message
            Integer lineNumber = extractLineNumber(e.getMessage());
            String message = e.getMessage() != null ? e.getMessage() : "Unknown compilation error";
            return CompileResponse.error(message, lineNumber);
        }
    }
    
    /**
     * Executes generated Java test code and returns results
     */
    public RunResponse runTests(String generatedJava) {
        List<String> logs = new ArrayList<>();
        
        try {
            // Clean up the input - remove any BOM or problematic characters
            if (generatedJava.startsWith("\uFEFF")) {
                generatedJava = generatedJava.substring(1);
            }
            generatedJava = generatedJava.trim();
            
            // Debug: log what we're about to write
            System.out.println("=== CODE TO BE WRITTEN TO FILE ===");
            System.out.println("Length: " + generatedJava.length());
            String[] lines = generatedJava.split("\n");
            System.out.println("Number of lines: " + lines.length);
            for (int i = 0; i < Math.min(15, lines.length); i++) {
                System.out.println("Line " + (i+1) + ": " + lines[i]);
            }
            System.out.println("=== END CODE PREVIEW ===");
            
            // Create temporary directory for compilation
            Path tempDir = Files.createTempDirectory("testforge");
            Path sourceDir = tempDir.resolve("com/testlang");
            Files.createDirectories(sourceDir);
            Path sourceFile = sourceDir.resolve("GeneratedTests.java");
            
            // Write with explicit UTF-8 encoding
            Files.writeString(sourceFile, generatedJava, java.nio.charset.StandardCharsets.UTF_8);
            
            // Debug: verify what was written
            String written = Files.readString(sourceFile);
            System.out.println("=== VERIFICATION: FILE CONTENT ===");
            System.out.println("Written file path: " + sourceFile.toAbsolutePath());
            System.out.println("Written length: " + written.length());
            System.out.println("First 200 chars: " + written.substring(0, Math.min(200, written.length())));
            System.out.println("=== END VERIFICATION ===");
            
            logs.add("📝 Created temporary test file at: " + sourceFile);
            
            // Compile the Java source
            System.out.println("=== STARTING JAVA COMPILATION ===");
            JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
            if (compiler == null) {
                System.out.println("ERROR: No Java compiler available");
                return RunResponse.error("No Java compiler available. Ensure JDK is installed.");
            }
            System.out.println("Java compiler found: " + compiler.getClass().getName());
            
            DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<>();
            StandardJavaFileManager fileManager = compiler.getStandardFileManager(diagnostics, null, null);
            
            // Set classpath to include JUnit and source path
            String classpath = System.getProperty("java.class.path");
            System.out.println("Classpath length: " + classpath.length());
            List<String> options = Arrays.asList(
                "-classpath", classpath, 
                "-d", tempDir.toString(),
                "-sourcepath", tempDir.toString()
            );
            
            Iterable<? extends JavaFileObject> compilationUnits = 
                fileManager.getJavaFileObjects(sourceFile.toFile());
            
            JavaCompiler.CompilationTask task = compiler.getTask(
                null, fileManager, diagnostics, options, null, compilationUnits
            );
            
            System.out.println("Calling compiler...");
            boolean compilationSuccess = task.call();
            System.out.println("Compilation result: " + compilationSuccess);
            fileManager.close();
            
            if (!compilationSuccess) {
                StringBuilder errorMsg = new StringBuilder("Compilation failed:\n");
                for (Diagnostic<? extends JavaFileObject> diagnostic : diagnostics.getDiagnostics()) {
                    String msg = String.format("Line %d: %s", 
                        diagnostic.getLineNumber(), 
                        diagnostic.getMessage(null));
                    System.out.println("Compilation error: " + msg);
                    errorMsg.append(msg + "\n");
                    logs.add("❌ " + diagnostic.getMessage(null));
                }
                return RunResponse.error(errorMsg.toString());
            }
            
            System.out.println("=== COMPILATION SUCCESSFUL, RUNNING TESTS ===");
            logs.add("✅ Java compilation successful");
            
            // Load and run tests using JUnit Platform
            URLClassLoader classLoader = new URLClassLoader(
                new URL[]{tempDir.toUri().toURL()},
                Thread.currentThread().getContextClassLoader()
            );
            
            // Create custom test listener to capture results
            TestResultListener listener = new TestResultListener(logs);
            
            LauncherDiscoveryRequest request = LauncherDiscoveryRequestBuilder.request()
                .selectors(DiscoverySelectors.selectClass("com.testlang.GeneratedTests"))
                .build();
            
            Launcher launcher = LauncherFactory.create();
            launcher.registerTestExecutionListeners(listener);
            
            // Set context class loader for test execution
            Thread.currentThread().setContextClassLoader(classLoader);
            
            try {
                launcher.execute(request);
            } finally {
                Thread.currentThread().setContextClassLoader(classLoader.getParent());
                classLoader.close();
            }
            
            // Cleanup temp files
            deleteDirectory(tempDir);
            
            logs.add(String.format("📊 Results: %d passed, %d failed", 
                listener.getPassed(), listener.getFailed()));
            
            return RunResponse.success(listener.getPassed(), listener.getFailed(), logs);
            
        } catch (Exception e) {
            logs.add("❌ Error: " + e.getMessage());
            return RunResponse.error("Test execution failed: " + e.getMessage());
        }
    }
    
    /**
     * Extracts line number from error messages if present
     */
    private Integer extractLineNumber(String message) {
        if (message == null) return null;
        
        // Try common patterns like "line 5" or "Line: 5" or ":5:"
        Pattern[] patterns = {
            Pattern.compile("line\\s*(\\d+)", Pattern.CASE_INSENSITIVE),
            Pattern.compile(":(\\d+):"),
            Pattern.compile("at line (\\d+)")
        };
        
        for (Pattern pattern : patterns) {
            Matcher matcher = pattern.matcher(message);
            if (matcher.find()) {
                try {
                    return Integer.parseInt(matcher.group(1));
                } catch (NumberFormatException e) {
                    // Continue to next pattern
                }
            }
        }
        return null;
    }
    
    /**
     * Recursively deletes a directory
     */
    private void deleteDirectory(Path path) throws IOException {
        if (Files.exists(path)) {
            Files.walk(path)
                .sorted(Comparator.reverseOrder())
                .forEach(p -> {
                    try {
                        Files.delete(p);
                    } catch (IOException e) {
                        // Ignore cleanup errors
                    }
                });
        }
    }
    
    /**
     * JUnit test execution listener to capture results
     */
    private static class TestResultListener implements TestExecutionListener {
        private int passed = 0;
        private int failed = 0;
        private final List<String> logs;
        
        public TestResultListener(List<String> logs) {
            this.logs = logs;
        }
        
        @Override
        public void executionFinished(TestIdentifier testIdentifier, TestExecutionResult result) {
            if (testIdentifier.isTest()) {
                String testName = testIdentifier.getDisplayName();
                switch (result.getStatus()) {
                    case SUCCESSFUL:
                        passed++;
                        logs.add("✅ " + testName + " - PASSED");
                        break;
                    case FAILED:
                        failed++;
                        String errorMsg = result.getThrowable()
                            .map(Throwable::getMessage)
                            .orElse("Unknown error");
                        logs.add("❌ " + testName + " - FAILED: " + errorMsg);
                        break;
                    case ABORTED:
                        failed++;
                        logs.add("⚠️ " + testName + " - ABORTED");
                        break;
                }
            }
        }
        
        public int getPassed() { return passed; }
        public int getFailed() { return failed; }
    }
}
