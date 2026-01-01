package com.testlang;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeAll;
import static org.junit.jupiter.api.Assertions.*;
import java.net.http.*;
import java.net.URI;
import java.io.IOException;
import java.time.Duration;

public class GeneratedTests {

    private static String BASE_URL = "http://localhost:8080";
    private static HttpClient client;

    @BeforeAll
    public static void setup() {
        client = HttpClient.newHttpClient();
        BASE_URL = "http://localhost:8080";
    }

    @Test
    public void test_Login() throws Exception {
        // POST request
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(BASE_URL + "/api/login"))
            .timeout(Duration.ofSeconds(10))
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString("{ \\\"username\\\": \\\"admin\\\", \\\"password\\\": \\\"1234\\\" }"));

        HttpRequest request = requestBuilder.build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

        // Check: status
        assertEquals(200, response.statusCode(), "Status code should be 200");

        // Check: header
        assertTrue(response.headers().firstValue("Content-Type").orElse("").contains("json"), "Header 'Content-Type' should contain 'json'");

        // Check: body
        assertTrue(response.body().contains("token"), "Body should contain 'token'");

    }

    @Test
    public void test_GetUser() throws Exception {
        // GET request
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(BASE_URL + "/api/users/42"))
            .timeout(Duration.ofSeconds(10))
            .header("Content-Type", "application/json")
            .GET();

        HttpRequest request = requestBuilder.build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

        // Check: status
        assertEquals(200, response.statusCode(), "Status code should be 200");

        // Check: body
        assertTrue(response.body().contains("\\\"id\\\": 42"), "Body should contain '\\\"id\\\": 42'");

    }

    @Test
    public void test_UpdateUser() throws Exception {
        // PUT request
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(BASE_URL + "/api/users/42"))
            .timeout(Duration.ofSeconds(10))
            .header("Content-Type", "application/json")
            .PUT(HttpRequest.BodyPublishers.ofString("{ \\\"role\\\": \\\"ADMIN\\\" }"));

        HttpRequest request = requestBuilder.build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

        // Check: status
        assertEquals(200, response.statusCode(), "Status code should be 200");

        // Check: header
        assertTrue(response.headers().firstValue("Content-Type").orElse("").contains("json"), "Header 'Content-Type' should contain 'json'");

        // Check: body
        assertTrue(response.body().contains("\\\"updated\\\": true"), "Body should contain '\\\"updated\\\": true'");

        // Check: body
        assertTrue(response.body().contains("\\\"role\\\": \\\"ADMIN\\\""), "Body should contain '\\\"role\\\": \\\"ADMIN\\\"'");

    }

    @Test
    public void test_DeleteUser() throws Exception {
        // DELETE request
        HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
            .uri(URI.create(BASE_URL + "/api/users/42"))
            .timeout(Duration.ofSeconds(10))
            .header("Content-Type", "application/json")
            .DELETE();

        HttpRequest request = requestBuilder.build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

        // Check: status
        assertEquals(204, response.statusCode(), "Status code should be 204");

    }

}
