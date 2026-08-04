-- 1. Emplacements
INSERT INTO emplacement (libelle, description) VALUES
('Stand A1', 'Secteur entrée principale - Primeurs'),
('Allée B - Stand 12', 'Zone textile et habillement'),
('Stand C3', 'Espace artisanat et fait-main'),
('Zone D - Place centrale', 'Plein air - Produits divers'),
('Stand E5', 'Secteur Nord - Fruits & Légumes')
ON CONFLICT (libelle) DO NOTHING;


-- 3. Vendeurs (Liaison dynamique par le libellé de l'emplacement)
INSERT INTO vendeur (nom, prenom, datenais, type_vendeur, id_emplacement, statut, photo) VALUES
('Dupont', 'Jean', '1985-04-12', 'FRUITS', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Stand A1'), true, NULL),
('Martin', 'Sophie', '1992-08-25', 'LEGUMES', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Stand A1'), true, NULL),
('Bernard', 'Luc', '1978-11-03', 'ARTISANAT', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Stand C3'), true, NULL),
('Petit', 'Marie', '1995-01-30', 'VETEMENTS', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Allée B - Stand 12'), true, NULL),
('Robert', 'Pierre', '1968-06-18', 'AUTRE', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Zone D - Place centrale'), false, NULL),
('Richard', 'Claire', '1990-09-14', 'LEGUMES', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Stand E5'), true, NULL),
('Durand', 'Antoine', '1982-12-01', 'ARTISANAT', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Stand C3'), true, NULL),
('Moreau', 'Thomas', '1988-03-22', 'VETEMENTS', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Allée B - Stand 12'), false, NULL),
('Simon', 'Julie', '1998-07-08', 'FRUITS', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Stand E5'), true, NULL),
('Laurent', 'Michel', '1975-05-19', 'AUTRE', (SELECT id_emplacement FROM emplacement WHERE libelle = 'Zone D - Place centrale'), true, NULL)
ON CONFLICT DO NOTHING;