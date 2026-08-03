package com.example.devMob.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.devMob.entity.Emplacement;
import com.example.devMob.repository.EmplacementRepository;
import com.example.devMob.repository.VendeurRepository;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/emplacements")
public class EmplacementController {

    private final EmplacementRepository repo;
    private final VendeurRepository vendeurRepository;

    EmplacementController(EmplacementRepository repo, VendeurRepository vendeurRepository) {
        this.repo = repo;
        this.vendeurRepository = vendeurRepository;
    }

    @GetMapping
    public List<Emplacement> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public ResponseEntity<Emplacement> create(@Valid @RequestBody Emplacement e) {
        return ResponseEntity.ok(repo.save(e));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Emplacement> update(@PathVariable Long id, @Valid @RequestBody Emplacement updated) {
        return repo.findById(id).map(e -> {
            e.setLibelle(updated.getLibelle());
            e.setDescription(updated.getDescription());
            return ResponseEntity.ok(repo.save(e));
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Vérifie si l'emplacement est utilisé avant suppression
    @GetMapping("/{id}/usage")
    public ResponseEntity<?> checkUsage(@PathVariable Long id) {
        boolean used = vendeurRepository.existsByEmplacement_IdEmplacement(id);
        long count = used ? vendeurRepository.countByEmplacement_IdEmplacement(id) : 0;
        return ResponseEntity.ok(Map.of("used", used, "count", count));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        boolean used = vendeurRepository.existsByEmplacement_IdEmplacement(id);
        if (used) {
            long count = vendeurRepository.countByEmplacement_IdEmplacement(id);
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "Cet emplacement est utilisé par " + count + " vendeur(s)", "count", count));
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}