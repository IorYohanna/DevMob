package com.example.devMob.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.devMob.dto.LoginRequest;
import com.example.devMob.dto.LoginResponse;
import com.example.devMob.entity.Utilisateur;
import com.example.devMob.repository.UtilisateurRepository;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UtilisateurRepository utilisateurRepository;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    AuthController(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        Utilisateur user = utilisateurRepository.findByUsername(req.getUsername());

        if (user == null || !encoder.matches(req.getPassword(), user.getPassword())) {
            return ResponseEntity.status(401).body("Identifiants incorrects");
        }

        return ResponseEntity.ok(new LoginResponse(user.getId(), user.getUsername(), user.getRole()));
    }
}