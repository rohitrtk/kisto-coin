package dev.rohitkisto.kistocoin.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import dev.rohitkisto.kistocoin.dto.ApiResponse;

@RestController
public class HealthCheckController {
    
    @GetMapping("/healthCheck")
    public ResponseEntity<ApiResponse<String>> healthCheck() {
        return ResponseEntity.ok(new ApiResponse<>("Running"));
    }
}
