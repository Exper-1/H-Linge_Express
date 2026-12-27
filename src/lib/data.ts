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
  address: string;
  whatsapp: string;
  openingHours: string;
  zones: string[];
  deadline: string;
  photos: string[];
};

export type Service = {
  name: string;
  description: string;
  price: number;
};

export const pressings: Pressing[] = [
  { slug: "cotonou-propre", name: "Cotonou Propre", district: "Hêvié Dodji · Atlantique", description: "Pressing de démonstration premium pour particuliers et professionnels.", rating: 4.9, reviews: 128, accent: "#0FA66E", delivery: "Gratuite dès 15 000 FCFA", phone: "+229 01 66 00 10 10", address: "Rue principale, Hêvié Dodji, Atlantique", whatsapp: "+229 01 66 00 10 10", openingHours: "Lundi–Samedi : 08 h 00–18 h 30", zones: ["Hêvié Dodji", "Calavi", "Akassato"], deadline: "24 à 48 heures", photos: ["", "", ""] },
  { slug: "atelier-clair", name: "Atelier Clair", district: "Hêvié Dodji · Atlantique", description: "Pressing fictif spécialisé dans le soin délicat du linge.", rating: 4.8, reviews: 96, accent: "#2F80ED", delivery: "Collecte disponible", phone: "+229 01 66 11 20 20", address: "Marché de Hêvié Dodji, Atlantique", whatsapp: "+229 01 66 11 20 20", openingHours: "Lundi–Vendredi : 08 h 00–18 h 00", zones: ["Hêvié Dodji", "Zounkon", "Kpanroun"], deadline: "48 heures", photos: ["", "", ""] },
  { slug: "pressing-etoile", name: "Pressing Étoile", district: "Hêvié Dodji · Atlantique", description: "Pressing de démonstration proposant un service express.", rating: 4.7, reviews: 84, accent: "#F59E0B", delivery: "Livraison le lendemain", phone: "+229 01 67 30 40 50", address: "Carrefour central, Hêvié Dodji, Atlantique", whatsapp: "+229 01 67 30 40 50", openingHours: "Lundi–Samedi : 07 h 30–19 h 00", zones: ["Hêvié Dodji", "Aguégué", "Tankpè"], deadline: "24 heures", photos: ["", "", ""] },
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
