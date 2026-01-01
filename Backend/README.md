# TestLang++ Compiler

A Domain-Specific Language (DSL) for HTTP API testing that compiles to JUnit 5 tests.

**Name:** H D M Y Gurunada
**IT Number** IT23736528  
**Course:** SE2062  
**Submission Date:** October 25, 2025

---

## Quick Start Guide

### Prerequisites
- Java 11 or higher
- Maven 3.6+
- IntelliJ IDEA (recommended)

---

## 1. How to Run the Backend

The backend is a Spring Boot application that provides test endpoints.

### Start the Backend:

**Using IntelliJ**
1. Open the `testlang-demo` project
2. Find `TestlangDemoApplication.java` (in `src/main/java/com/testlang/testlangdemo/`)
3. Right-click → **Run 'TestlangDemoApplication'**




**Backend is now running on:** `http://localhost:8080`

**Available Endpoints:**
- `POST /api/login` - Returns `{"token": "...", "success": true}`
- `GET /api/users/{id}` - Returns user data
- `PUT /api/users/{id}` - Updates user role
- `DELETE /api/users/{id}` - Deletes user

**Keep the backend running** while testing!

---

## 2. How to Run the Parser (Compiler)

The parser reads `.test` files and generates JUnit 5 test code.

### Step 1: Build the Compiler


1. Open the Maven panel (View → Tool Windows → Maven, or click "Maven" on the right sidebar)
2. Expand `testlang-compiler` → `Lifecycle`
3. Double-click `clean`
4. Wait for completion, then double-click `compile`
5. Wait for "BUILD SUCCESS" message

This will:
- Generate `Lexer.java` from `testlang.flex` (JFlex)
- Generate `parser.java`  from `parser.cup` (CUP)
- Compile all Java sources

### Step 2: Prepare Your Test File

Create or use the provided `example.test`:



### Step 3: Run the Parser


1. Right-click `Main.java` → **Run 'Main.main()'**
2. Edit configuration → Program arguments: `example.test src/test/java/com/testlang/GeneratedTests.java`
3. Click Run



**Expected Output:**
```
Reading: example.test
Scanning...
Parsing...
Found 3 test(s)
Generating code...
Success! Generated: GeneratedTests.java
```

**Result:** `GeneratedTests.java` is created in the test source folder

---

## 3. How to Run Tests





**Make sure the backend is still running!**

**Option A: Using IntelliJ**
1. Navigate to `src/test/java/com/testlang/GeneratedTests.java`
2. Right-click → **Run 'GeneratedTests'**

**Option B: Using Maven**
1. Open the Maven panel (View → Tool Windows → Maven, or click "Maven" on the right sidebar)
2. Expand `testlang-compiler` → `Lifecycle`
3. Double-click `test`



**Expected Output:**
```
[INFO] Tests run: 4, Failures: 0, Errors: 0, Skipped: 0

test_Login PASSED
test_GetUser PASSED
test_UpdateUser PASSED
test_DeleteUser PASSED

[INFO] BUILD SUCCESS
```

---




## Technical Details

### Architecture

**Lexer (JFlex):**
- Tokenizes input into keywords, identifiers, strings, numbers
- Handles comments, whitespace, escape sequences
- Reports line/column positions for errors

**Parser (CUP):**
- Builds Abstract Syntax Tree (AST) from tokens
- Validates syntax and structure
- Handles grammar rules for config, variables, tests

**Code Generator:**
- Walks AST to generate Java code
- Substitutes variables in strings and paths
- Produces compilable JUnit 5 tests with HttpClient

**Generated Tests:**
- Use Java 11+ HttpClient (no external libraries)
- JUnit 5 framework (@Test, @BeforeAll, assertions)
- Self-contained test class with setup and assertions

### Dependencies

- **JFlex 1.8.2** - Lexical analyzer generator
- **CUP 11b-20160615** - Parser generator
- **JUnit 5.9.2** - Testing framework
- **Java 11+** - HttpClient, modern syntax

---


## Author Information

**Name:** H D M Y Gurunada
**IT Number:** IT23736528  
**Course:** SE2062 - TestLang++ Assignment  
**Date:** October 25, 2025

---

