package com.ecommerce.userservice.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @PostMapping("/login")
    public ResponseEntity<?> login() {
        // Mock login response
        return ResponseEntity.ok().body("{\"token\": \"mock-jwt-token-for-hackathon\"}");
    }
}
