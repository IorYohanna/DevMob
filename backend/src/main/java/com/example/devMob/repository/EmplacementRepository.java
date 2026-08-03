package com.example.devMob.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.devMob.entity.Emplacement;

public interface EmplacementRepository extends JpaRepository<Emplacement, Long> {
    List<Emplacement> findByLibelleContainingIgnoreCase(String libelle);
}
