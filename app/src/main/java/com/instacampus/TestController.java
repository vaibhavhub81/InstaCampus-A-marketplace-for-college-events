package com.instacampus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
public class TestController {
    @GetMapping("/api/hello")
    public String hello() {
        return "Hello, InstaCampus Backend is running!";
    }
}
