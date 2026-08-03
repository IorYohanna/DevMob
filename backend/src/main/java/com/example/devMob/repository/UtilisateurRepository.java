package com.example.devMob.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.devMob.entity.Utilisateur;

public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
    Utilisateur findByUsername(String username);

}
