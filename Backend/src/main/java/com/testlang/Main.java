package com.testlang;


import java_cup.runtime.*;

import java.io.*;
import java.sql.SQLOutput;

public class Main {
    public static void main(String[] args) {
        if(args.length == 0) {
            System.out.println("Usage: java Main <input.test> [output.java]");
            System.out.println("Example: java Main example.test com.testlang.GeneratedTests.java");
            System.exit(1);

        }

        String inputFile = args[0];
        String outputFile = args.length > 1 ? args[1] : "src/test/java/com/testlang/GeneratedTests.java";

        try {
            System.out.println("Reading: " + inputFile);

            // Read input file
            FileReader reader =new FileReader(inputFile);


            //lex (Token)
            System.out.println("Scanning....");
            com.testlang.Lexer lexer = new com.testlang.Lexer(reader);

            //parse (AST building)
            System.out.println("Parsing....");
            parser p = new parser(lexer);
            TestFile ast = (TestFile) p.parse().value;

            if (ast == null) {
                System.out.println("Error: Failed to parse the input test file.");
                System.exit(1);
            }

            System.out.println("Found " + ast.tests.size() + " test(s)");


            //generate java code
            System.out.println("Generating Java code...");
            CodeGenerator generator = new CodeGenerator(ast);
            generator.writeToFile(outputFile);

            System.out.println("Successfully generated: " + outputFile);
            System.out.println("\n Next Steps: \n");
            System.out.println("    1. Compile: mvn clean compile\n");
            System.out.println("    2. Run Tests: mvn test \n");
            System.out.println("    Make sure the backend is running on http://localhost:8080)");

        } catch (FileNotFoundException e) {
            System.out.println("Error: File not found - " + inputFile);
            System.exit(1);
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            System.exit(1);
        }
    }
}
