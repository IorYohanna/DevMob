package com.example.devMob.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.devMob.entity.TypeVendeur;
import com.example.devMob.entity.Vendeur;

import java.util.List;

public interface VendeurRepository extends JpaRepository<Vendeur, Long> {

    List<Vendeur> findByNomContainingIgnoreCase(String nom);

    List<Vendeur> findByNomContainingIgnoreCaseOrPrenomContainingIgnoreCase(String nom, String prenom);

    List<Vendeur> findByTypeVendeur(TypeVendeur typeVendeur);

    List<Vendeur> findByStatut(Boolean statut);

    List<Vendeur> findByNomContainingIgnoreCaseAndTypeVendeur(String nom, TypeVendeur typeVendeur);

    long countByEmplacement_IdEmplacement(Long idEmplacement);

    boolean existsByEmplacement_IdEmplacement(Long idEmplacement);
}