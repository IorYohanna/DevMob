package com.example.devMob.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.devMob.entity.TypeVendeur;
import com.example.devMob.entity.Vendeur;

import java.util.List;

public interface VendeurRepository extends JpaRepository<Vendeur, Long> {
    List<Vendeur> findByNpmContainingIgnoreCase(String npm);

    List<Vendeur> findByTypeVendeur(TypeVendeur typeVendeur);

    List<Vendeur> findByStatut(Boolean statut);

    List<Vendeur> findByNpmContainingIgnoreCaseAndTypeVendeur(String npm, TypeVendeur typeVendeur);
}
