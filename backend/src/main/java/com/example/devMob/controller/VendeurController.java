package com.example.devMob.controller;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.devMob.entity.TypeVendeur;
import com.example.devMob.entity.Vendeur;
import com.example.devMob.repository.EmplacementRepository;
import com.example.devMob.repository.VendeurRepository;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.HashMap;

@RestController
@RequestMapping("/vendeurs")
public class VendeurController {

    private final VendeurRepository vendeurRepository;
    private final EmplacementRepository emplacementRepository;

    VendeurController(VendeurRepository vendeurRepository, EmplacementRepository emplacementRepository) {
        this.vendeurRepository = vendeurRepository;
        this.emplacementRepository = emplacementRepository;
    }

    @GetMapping
    public List<Vendeur> getAll() {
        return vendeurRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Vendeur> getById(@PathVariable Long id) {
        Optional<Vendeur> vendeur = vendeurRepository.findById(id);
        return vendeur.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public List<Vendeur> search(
            @RequestParam(required = false) String nom,
            @RequestParam(required = false) TypeVendeur type) {

        if (nom != null && type != null) {
            return vendeurRepository.findByNomContainingIgnoreCaseAndTypeVendeur(nom, type);
        } else if (nom != null) {
            return vendeurRepository.findByNomContainingIgnoreCaseOrPrenomContainingIgnoreCase(nom, nom);
        } else if (type != null) {
            return vendeurRepository.findByTypeVendeur(type);
        }
        return vendeurRepository.findAll();
    }

    @GetMapping("/filter")
    public List<Vendeur> filter(
            @RequestParam(required = false) String nom,
            @RequestParam(required = false) TypeVendeur type,
            @RequestParam(required = false) Boolean statut,
            @RequestParam(required = false) Long idEmplacement) {

        List<Vendeur> result = vendeurRepository.findAll();

        if (nom != null && !nom.isBlank()) {
            String nomLower = nom.toLowerCase();
            result = result.stream()
                    .filter(v -> v.getNom().toLowerCase().contains(nomLower)
                            || v.getPrenom().toLowerCase().contains(nomLower))
                    .toList();
        }
        if (type != null) {
            result = result.stream().filter(v -> v.getTypeVendeur() == type).toList();
        }
        if (statut != null) {
            result = result.stream().filter(v -> statut.equals(v.getStatut())).toList();
        }
        if (idEmplacement != null) {
            result = result.stream()
                    .filter(v -> v.getEmplacement() != null
                            && idEmplacement.equals(v.getEmplacement().getIdEmplacement()))
                    .toList();
        }

        return result;
    }

    @GetMapping("/statut/{statut}")
    public List<Vendeur> getByStatut(@PathVariable Boolean statut) {
        return vendeurRepository.findByStatut(statut);
    }

    // Stats enrichies avec répartition par emplacement
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        List<Vendeur> tous = vendeurRepository.findAll();
        long total = tous.size();
        long actifs = tous.stream().filter(v -> Boolean.TRUE.equals(v.getStatut())).count();

        Map<TypeVendeur, Long> parType = new HashMap<>();
        for (TypeVendeur type : TypeVendeur.values()) {
            long count = tous.stream().filter(v -> v.getTypeVendeur() == type).count();
            parType.put(type, count);
        }

        Map<String, Long> parEmplacement = new HashMap<>();
        emplacementRepository.findAll().forEach(e -> {
            long count = vendeurRepository.countByEmplacement_IdEmplacement(e.getIdEmplacement());
            parEmplacement.put(e.getLibelle(), count);
        });

        long sansEmplacement = tous.stream().filter(v -> v.getEmplacement() == null).count();
        if (sansEmplacement > 0) {
            parEmplacement.put("Non assigné", sansEmplacement);
        }

        return Map.of(
                "total", total,
                "actifs", actifs,
                "inactifs", total - actifs,
                "parType", parType,
                "parEmplacement", parEmplacement);
    }

    @PostMapping
    public ResponseEntity<Vendeur> create(@Valid @RequestBody Vendeur vendeur) {
        Vendeur saved = vendeurRepository.save(vendeur);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vendeur> update(@PathVariable Long id, @Valid @RequestBody Vendeur updated) {
        return vendeurRepository.findById(id)
                .map(vendeur -> {
                    vendeur.setNom(updated.getNom());
                    vendeur.setPrenom(updated.getPrenom());
                    vendeur.setDatenais(updated.getDatenais());
                    vendeur.setPhoto(updated.getPhoto());
                    vendeur.setTypeVendeur(updated.getTypeVendeur());
                    vendeur.setEmplacement(updated.getEmplacement());
                    vendeur.setStatut(updated.getStatut());
                    Vendeur saved = vendeurRepository.save(vendeur);
                    return ResponseEntity.ok(saved);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!vendeurRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        vendeurRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}