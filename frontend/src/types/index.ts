export type TypeVendeur = "FRUITS" | "LEGUMES" | "ARTISANAT" | "VETEMENTS" | "AUTRE";

export interface Emplacement {
  idEmplacement: number;
  libelle: string;
  description?: string;
}

export interface Vendeur {
  idVend: number;
  nom: string;
  prenom: string;
  datenais: string; // format ISO "YYYY-MM-DD"
  photo?: string | null; // base64
  typeVendeur: TypeVendeur;
  emplacement?: Emplacement | null;
  statut: boolean;
}

export type Role = "ADMIN" | "USER";

export interface Utilisateur {
  id: number;
  username: string;
  role: Role;
}

export interface AuthUser {
  id: number;
  username: string;
  role: string;
}

export interface Stats {
  total: number;
  actifs: number;
  inactifs: number;
  parType: Record<string, number>;
  parEmplacement: Record<string, number>;
}