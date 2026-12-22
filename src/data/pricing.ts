// Dane cennika: jedno źródło dla sekcji „Cennik” na stronie głównej i dla podstron usług.
// Zmieniasz cenę tutaj — zmienia się wszędzie.

export interface Plan {
  name: string;
  segment: string;
  limit: string;
  prefix: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  highlighted: boolean;
}

export const jdgPlans: Plan[] = [
  {
    name: "Pakiet Start",
    segment: "Mała JDG",
    limit: "do 20 rekordów księgowych",
    prefix: "",
    price: "299 zł",
    period: "/mies. netto",
    desc: "Dla jednoosobowych działalności z niewielką liczbą dokumentów.",
    features: [
      "Do 20 rekordów księgowych / mies.",
      "Rozliczenia ZUS i US",
      "Roczne zeznanie podatkowe",
      "Kontakt e-mail i telefoniczny",
    ],
    highlighted: false,
  },
  {
    name: "Pakiet Optima",
    segment: "Mała JDG",
    limit: "do 50 rekordów księgowych",
    prefix: "od",
    price: "300 zł",
    period: "/mies. netto",
    desc: "Dla rozwijających się jednoosobowych działalności.",
    features: [
      "Do 50 rekordów księgowych / mies.",
      "Rozliczenia ZUS i US",
      "Roczne zeznanie podatkowe",
      "Bieżące konsultacje podatkowe",
      "Dedykowany opiekun",
    ],
    highlighted: true,
  },
  {
    name: "Pakiet PRO",
    segment: "Mała JDG",
    limit: "do 100 rekordów księgowych",
    prefix: "od",
    price: "500 zł",
    period: "/mies. netto",
    desc: "Dla aktywnych działalności z dużą liczbą dokumentów.",
    features: [
      "Do 100 rekordów księgowych / mies.",
      "Rozliczenia ZUS i US",
      "Roczne zeznanie podatkowe",
      "Bieżące konsultacje podatkowe",
      "Dedykowany opiekun",
    ],
    highlighted: false,
  },
];

export const spolkaPlans: Plan[] = [
  {
    name: "Mała Sp. z o.o.",
    segment: "Ryczałt",
    limit: "do 45 rekordów księgowych",
    prefix: "",
    price: "450 zł",
    period: "/mies. netto",
    desc: "Mały podatnik na pełnej księgowości i VAT.",
    features: [
      "Do 45 rekordów księgowych / mies.",
      "Pełna księgowość",
      "Rozliczenia VAT",
      "Dedykowany opiekun",
    ],
    highlighted: false,
  },
  {
    name: "Średnia Sp. z o.o.",
    segment: "Większy mały podatnik",
    limit: "do 100 rekordów księgowych",
    prefix: "od",
    price: "1100 zł",
    period: "/mies. netto",
    desc: "Większy mały podatnik na pełnej księgowości i VAT.",
    features: [
      "Do 100 rekordów księgowych / mies.",
      "Pełna księgowość",
      "Rozliczenia VAT",
      "Bieżące konsultacje podatkowe",
      "Dedykowany opiekun",
    ],
    highlighted: true,
  },
  {
    name: "Średnia Sp. z o.o.",
    segment: "Średni podatnik",
    limit: "do 300 rekordów księgowych",
    prefix: "od",
    price: "2700 zł",
    period: "/mies. netto",
    desc: "Średni podatnik na pełnej księgowości i VAT.",
    features: [
      "Do 300 rekordów księgowych / mies.",
      "Pełna księgowość",
      "Rozliczenia VAT",
      "Bieżące konsultacje podatkowe",
      "Dedykowany opiekun",
    ],
    highlighted: false,
  },
  {
    name: "Średnia Sp. z o.o.",
    segment: "Średni podatnik",
    limit: "do 500 rekordów księgowych",
    prefix: "od",
    price: "4300 zł",
    period: "/mies. netto",
    desc: "Średni podatnik na pełnej księgowości i VAT.",
    features: [
      "Do 500 rekordów księgowych / mies.",
      "Pełna księgowość",
      "Rozliczenia VAT",
      "Bieżące konsultacje podatkowe",
      "Dedykowany opiekun",
    ],
    highlighted: false,
  },
];

export const customFeatures = [
  "Nielimitowane dokumenty",
  "Pełne księgi handlowe",
  "Kadry i płace bez limitu",
  "CIT Estoński, NGO, fundacje rodzinne",
  "Controlling i analizy ekonomiczne",
  "Priorytetowe wsparcie",
];

/** Kwota z pola price, np. "1100 zł" -> 1100 */
export function priceAmount(plan: Plan): number {
  return Number(plan.price.replace(/[^\d]/g, ""));
}

/** Najniższy pakiet z listy (do „od … zł”) */
export function cheapestPlan(plans: Plan[]): Plan {
  return plans.reduce((min, p) => (priceAmount(p) < priceAmount(min) ? p : min));
}
