package com.example.devMob.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@Table(name = "vendeur")
public class Vendeur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idVend;

    @NotBlank(message = "Le NPM est obligatoire")
    @Column(nullable = false, unique = true)
    private String npm;

    @NotNull(message = "La date de naissance est obligatoire")
    @Past(message = "La date de naissance doit être dans le passé")
    private LocalDate datenais;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String photo; 

    @Enumerated(EnumType.STRING)
    private TypeVendeur typeVendeur;

    private String emplacement;

    private Boolean statut = true; 
    public Vendeur() {}
    
}