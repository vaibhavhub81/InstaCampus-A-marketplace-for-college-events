package com.instacampus.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3001") // React frontend port
public class DashboardController {

    @GetMapping("/stats")
    public List<Map<String, Object>> getStats() {
        // Example static data — replace with real DB queries later
        List<Map<String, Object>> stats = new ArrayList<>();

        stats.add(Map.of("label", "Jan", "value", 10));
        stats.add(Map.of("label", "Feb", "value", 20));
        stats.add(Map.of("label", "Mar", "value", 30));
        stats.add(Map.of("label", "Apr", "value", 15));

        return stats;
    }
}
