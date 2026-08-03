package com.example.devMob.controller;

import com.example.devMob.entity.Utilisateur;
import com.example.devMob.repository.UtilisateurRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/utilisateurs")
public class UtilisateurController {

    private final UtilisateurRepository utilisateurRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    UtilisateurController(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
    }

    @GetMapping
    public List<Utilisateur> getAll() {
        return utilisateurRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Utilisateur> create(@RequestBody Utilisateur u) {
        u.setPassword(encoder.encode(u.getPassword()));
        if (u.getRole() == null) {
            u.setRole("ADMIN");
        }
        Utilisateur saved = utilisateurRepository.save(u);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}/password")
    public ResponseEntity<?> changePassword(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return utilisateurRepository.findById(id).map(u -> {
            u.setPassword(encoder.encode(body.get("newPassword")));
            utilisateurRepository.save(u);
            return ResponseEntity.ok().build();
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!utilisateurRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        utilisateurRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}