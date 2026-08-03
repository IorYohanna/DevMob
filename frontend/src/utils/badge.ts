export function calculAge(datenais: string): number {
  const birth = new Date(datenais);
  const diff = Date.now() - birth.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export function getBadge(age: number): { label: string; color: string; bg: string } | null {
  if (age < 25) return { label: "Jeune vendeur", color: "#4ade80", bg: "#1f4d2e" };
  if (age > 50) return { label: "Vendeur expérimenté", color: "#60a5fa", bg: "#1e3a5f" };
  return null;
}