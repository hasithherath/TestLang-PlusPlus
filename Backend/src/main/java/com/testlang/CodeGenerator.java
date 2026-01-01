package com.testlang;

import java.io.*;
import java.nio.MappedByteBuffer;
import java.util.*;

public class CodeGenerator {
    private TestFile ast;
    private Map<String, String> variables;
    private StringBuilder code;

    public CodeGenerator(TestFile ast) {
        this.ast = ast;
        this.variables = new HashMap<>();
        this.code = new StringBuilder();
    }

    public String generate() {

        code.append("package com.testlang;\n\n");
        code.append("import org.junit.jupiter.api.Test;\n");
        code.append("import org.junit.jupiter.api.BeforeAll;\n");
        code.append("import static org.junit.jupiter.api.Assertions.*;\n");
        code.append("import java.net.http.*;\n");
        code.append("import java.net.URI;\n");
        code.append("import java.io.IOException;\n");
        code.append("import java.time.Duration;\n\n");

        code.append("public class GeneratedTests {\n\n");
        code.append("    private static String BASE_URL = \"http://localhost:8080\";\n");
        code.append("    private static HttpClient client;\n\n");

        code.append("    @BeforeAll\n");
        code.append("    public static void setup() {\n");
        code.append("        client = HttpClient.newHttpClient();\n");

        if (ast.config != null){
            if (ast.config.baseUrl != null && !ast.config.baseUrl.isEmpty()){
                code.append("        BASE_URL = \"").append(ast.config.baseUrl).append("\";\n");
                // Collect all variables
            }
        }

        code.append("    }\n\n");


        for (Variable var : ast.variables) {
            variables.put(var.name, var.value);
        }

        for(Test test : ast.tests) {
            generateTest(test);
        }

        code.append("}\n");
        return code.toString();

        /* Generate Java code
        generateHeader();
        generateSetup();
        generateTestMethods();
        generateFooter();

        return code.toString(); */
    }

    private void generateTest(Test test) {
        code.append("    @Test\n");
        code.append("    public void test_").append(sanitizeName(test.name)).append("() throws Exception {\n");


        for (Request request : test.requests){
            generateRequest(request);
        }

        for (Assertion assertion : test.assertions){
            generateAssertion(assertion);
        }

        code.append("    }\n\n");
    }

    private void generateRequest(Request request) {
        String path = replaceVariables(request.path);

        code.append("        // ").append(request.method).append(" request\n");
        code.append("        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()\n");
        code.append("            .uri(URI.create(BASE_URL + \"").append(escapeJavaString(path)).append("\"))\n");
        code.append("            .timeout(Duration.ofSeconds(10))\n");

        // Add headers from config
        if (ast.config != null && ast.config.headers != null) {
            for (Map.Entry<String, String> header : ast.config.headers.entrySet()) {
                code.append("            .header(\"").append(escapeJavaString(header.getKey()))
                        .append("\", \"").append(escapeJavaString(header.getValue())).append("\")\n");
            }
        }

        // Add headers from request
        if (request.headers != null && !request.headers.isEmpty()) {
            for (Map.Entry<String, String> header : request.headers.entrySet()) {
                code.append("            .header(\"").append(escapeJavaString(header.getKey()))
                        .append("\", \"").append(escapeJavaString(header.getValue())).append("\")\n");
            }
        }

        // Set method and body
        if ("GET".equals(request.method)) {
            code.append("            .GET();\n");
        } else if ("DELETE".equals(request.method)) {
            code.append("            .DELETE();\n");
        } else {
            String body = "";
            if (request.body != null) {
                body = replaceVariables(request.body);
            }
            code.append("            .").append(request.method)
                    .append("(HttpRequest.BodyPublishers.ofString(\"")
                    .append(escapeJavaString(body)).append("\"));\n");
        }

        code.append("\n        HttpRequest request = requestBuilder.build();\n");
        code.append("        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\n\n");
    }

    private void generateAssertion(Assertion assertion) {
        code.append("        // Check: ").append(assertion.type).append("\n");

        switch (assertion.type) {
            case "status":
                code.append("        assertEquals(").append(assertion.expected)
                        .append(", response.statusCode(), \"Status code should be ")
                        .append(assertion.expected).append("\");\n");
                break;

            case "header":
                String headerName = assertion.target;
                if ("=".equals(assertion.operator)) {
                    code.append("        assertEquals(\"").append(escapeJavaString(assertion.expected))
                            .append("\", response.headers().firstValue(\"").append(escapeJavaString(headerName))
                            .append("\").orElse(\"\"), \"Header '").append(escapeJavaString(headerName)).append("' should match\");\n");
                } else if ("contains".equals(assertion.operator)) {
                    code.append("        assertTrue(response.headers().firstValue(\"")
                            .append(escapeJavaString(headerName)).append("\").orElse(\"\").contains(\"")
                            .append(escapeJavaString(assertion.expected)).append("\"), \"Header '")
                            .append(escapeJavaString(headerName)).append("' should contain '").append(escapeJavaString(assertion.expected)).append("'\");\n");
                }
                break;

            case "body":
                if ("contains".equals(assertion.operator)) {
                    code.append("        assertTrue(response.body().contains(\"")
                            .append(escapeJavaString(assertion.expected)).append("\"), \"Body should contain '")
                            .append(escapeJavaString(assertion.expected)).append("'\");\n");
                }
                break;
        }
        code.append("\n");
    }

    private String replaceVariables(String input) {
        if (input == null) return "";

        String result = input;
        for (Map.Entry<String, String> var : variables.entrySet()) {
            result = result.replace("$" + var.getKey(), var.getValue());
        }
        return result;
    }

    private String sanitizeName(String name) {
        return name.replaceAll("[^a-zA-Z0-9_]", "_");
    }

    // Properly escape strings for Java code
    private String escapeJavaString(String input) {
        if (input == null) return "";
        
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < input.length(); i++) {
            char c = input.charAt(i);
            if (c == '\\' && i + 1 < input.length()) {
                char next = input.charAt(i + 1);
                // Check if this is already an escape sequence like \" \\ \n \r \t
                if (next == '"' || next == '\\' || next == 'n' || next == 'r' || next == 't') {
                    // Already escaped, copy both characters and skip next
                    result.append(c);
                    result.append(next);
                    i++; // Skip the next character since we've handled it
                    continue;
                }
                // Lone backslash, escape it
                result.append("\\\\");
            } else if (c == '"') {
                result.append("\\\"");
            } else if (c == '\n') {
                result.append("\\n");
            } else if (c == '\r') {
                result.append("\\r");
            } else if (c == '\t') {
                result.append("\\t");
            } else {
                result.append(c);
            }
        }
        return result.toString();
    }

    public void writeToFile(String filename) throws IOException {
        try (FileWriter writer = new FileWriter(filename)) {
            writer.write(generate());
        }
    }
}