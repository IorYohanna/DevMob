package com.example.devMob.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@Table(name = "vendeur")
public class Vendeur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idVend;

    @NotBlank(message = "Le nom est obligatoire")
    @Column(nullable = false)
    private String nom;

    @NotBlank(message = "Le prénom est obligatoire")
    @Column(nullable = false)
    private String prenom;

    @NotNull(message = "La date de naissance est obligatoire")
    @Past(message = "La date de naissance doit être dans le passé")
    private LocalDate datenais;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String photo;

    @Enumerated(EnumType.STRING)
    private TypeVendeur typeVendeur;

    @ManyToOne
    @JoinColumn(name = "id_emplacement")
    private Emplacement emplacement;

    private Boolean statut = true;

    public Vendeur() {
    }
}