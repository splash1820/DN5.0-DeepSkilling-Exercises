package com.cognizant.spring_learn.controller;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.Date;
import java.util.Map;

@RestController
public class AuthenticationController {

    private static final String SECRET = "mysecretkey12345";

    @GetMapping(value = "/authenticate")
    public Map<String, String> authenticate(Authentication authentication) {
        String username = authentication.getName();

        // Generate JWT Token
        String token = Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 3600000)) // 1 hour expiration
                .signWith(SignatureAlgorithm.HS256, SECRET.getBytes())
                .compact();

        // Return JSON payload directly
        return Collections.singletonMap("token", token);
    }
}
