export type Pressing = {
  slug: string;
  name: string;
  district: string;
  description: string;
  rating: number;
  reviews: number;
  accent: string;
  delivery: string;
  phone: string;
};

export type Service = {
  name: string;
  description: string;
  price: number;
};

export const pressings: Pressing[] = [
  { slug: "cotonou-propre", name: "Cotonou Propre", district: "Ganhi · Cotonou", description: "Pressing premium pour particuliers et professionnels.", rating: 4.9, reviews: 128, accent: "#0FA66E", delivery: "Gratuite dès 15 000 FCFA", phone: "+229 01 66 00 10 10" },
  { slug: "atelier-clair", name: "Atelier Clair", district: "Cadjehoun · Cotonou", description: "Soin délicat du linge, repassage minutieux.", rating: 4.8, reviews: 96, accent: "#2F80ED", delivery: "Collecte disponible", phone: "+229 01 66 11 20 20" },
  { slug: "pressing-etoile", name: "Pressing Étoile", district: "Houéyiho · Cotonou", description: "Service express et entretien haut de gamme.", rating: 4.7, reviews: 84, accent: "#F59E0B", delivery: "Livraison le lendemain", phone: "+229 01 67 30 40 50" },
];

export const services: Service[] = [
  { name: "Chemise", description: "Lavage, séchage et repassage", price: 1200 },
  { name: "Costume", description: "Nettoyage à sec professionnel", price: 3500 },
  { name: "Robe", description: "Entretien délicat", price: 2800 },
  { name: "Couette", description: "Lavage profond jusqu’à 2 kg", price: 5500 },
];

export const demoOrders = [
  { number: "LEQ-2026-00018", customer: "Amina S.", pressing: "Cotonou Propre", status: "Prêt à être livré", total: 18400, date: "27 déc. 2026" },
  { number: "LEQ-2026-00017", customer: "Koffi J.", pressing: "Atelier Clair", status: "Repassage en cours", total: 9600, date: "27 déc. 2026" },
  { number: "LEQ-2026-00016", customer: "Sarah D.", pressing: "Pressing Étoile", status: "En cours de traitement", total: 12300, date: "26 déc. 2026" },
];
