// Lista usług: jedno źródło dla sekcji „Usługi” na stronie głównej i dla podstron usług.
// href = adres podstrony z opisem usługi (jeśli istnieje).

export interface Service {
  title: string;
  desc: string;
  href?: string;
  subtle?: boolean;
}

export interface ServiceCategory {
  label: string;
  id?: string;
  href?: string;
  /** napis linku do podstrony kategorii */
  linkLabel?: string;
  /** zdanie wyświetlane pod nazwą kategorii, nad listą usług */
  note?: string;
  services: Service[];
}

/** Usługi z danej kategorii (po fragmencie nazwy kategorii) */
export function servicesIn(labelStart: string): Service[] {
  return categories.find((c) => c.label.startsWith(labelStart))?.services ?? [];
}

export const categories: ServiceCategory[] = [
  {
    label: "Księgowość, rachunkowość, kadry i płace",
    href: "/ksiegowosc/",
    linkLabel: "Księgowość, kadry i płace — zobacz szczegóły i ceny",
    services: [
      { title: "Księgowość JDG", desc: "Pełna obsługa jednoosobowych działalności — zasady ogólne (skala podatkowa), podatek liniowy i ryczałt od przychodów ewidencjonowanych. Czynnym podatnikom VAT rozliczamy VAT i pliki JPK." },
      { title: "Rachunkowość Sp. z o.o. i S.A.", desc: "Pełne księgi handlowe dla spółek kapitałowych, rozliczenia CIT i estońskiego CIT. Specjalizujemy się w obsłudze sp. z o.o." },
      { title: "Wgląd do ksiąg w czasie rzeczywistym", desc: "Dostęp do programu księgowego i zapisów online — widzisz sytuację finansową firmy na bieżąco, bez czekania na raporty." },
      { title: "Kadry i płace", desc: "Umowy o pracę, umowy zlecenia i umowy o dzieło, listy płac, rozliczenia ZUS i pełna dokumentacja pracownicza zgodnie z obowiązującymi przepisami." },
      { title: "Obsługa NGO — fundacje i stowarzyszenia", desc: "Kompleksowa obsługa bilansowa i podatkowa organizacji pozarządowych — fundacji i stowarzyszeń (innych niż fundacje rodzinne)." },
      { title: "Fundacje rodzinne — pełna obsługa", desc: "Pełna obsługa księgowa, podatkowa i administracyjna fundacji rodzinnych. Od rejestracji po bieżące rozliczenia." },
    ],
  },
  {
    label: "Optymalizacja i analizy podatkowe",
    href: "/optymalizacja-i-analizy-podatkowe/",
    linkLabel: "Optymalizacja i analizy podatkowe — zobacz szczegóły",
    services: [
      { title: "Optymalizacje podatkowe", desc: "Legalne struktury minimalizujące obciążenia podatkowe. Wybór formy opodatkowania, planowanie wypłat, holding — analizujemy każdy wariant." },
      { title: "Zakładanie i restrukturyzacja firm", desc: "Rejestracja działalności, przekształcenia spółek, restrukturyzacje — pomagamy wybrać formę prawną i podatkową dopasowaną do Twojego biznesu." },
      { title: "Analizy podatkowe", desc: "Kompleksowa analiza obciążeń podatkowych przedsiębiorstwa, obejmująca ocenę formy opodatkowania, kosztów uzyskania przychodu oraz dostępnych ulg i zwolnień. Przygotowujemy analizę wraz z wnioskami." },
    ],
  },
  {
    label: "Controlling i analizy",
    href: "/controlling/",
    linkLabel: "Controlling i analizy — zobacz szczegóły",
    id: "kontroling", // kotwica /#kontroling (menu „Analizy”, przekierowania ze starej strony)
    services: [
      { title: "Cost controlling i budżetowanie", desc: "Budżety, analizy odchyleń i kontrola kosztów w czasie rzeczywistym. Wiesz gdzie idą pieniądze zanim zrobi się problem." },
      { title: "Analizy ekonomiczne działalności", desc: "Rentowność, marże, struktura kosztów i przychodów — regularny przegląd kondycji finansowej Twojej firmy." },
      { title: "Analiza ryzyka upadłościowego", desc: "Wczesne wykrywanie sygnałów zagrożenia płynności. Działamy zanim pojawi się konieczność restrukturyzacji lub upadłości." },
      { title: "Planowanie płatności i ochrona płynności", desc: "Monitorowanie terminów spływu należności i spłaty zobowiązań. Wskazujemy optymalny moment na zewnętrzne finansowanie — zanim zabraknie gotówki." },
      { title: "Nadzór i wykonywanie płatności", desc: "Realizacja płatności z rachunku klienta lub w jego imieniu z rachunku spółki CanLead. Pełna kontrola, zero opóźnień." },
    ],
  },
  {
    label: "Obsługa prawna przedsiębiorstw i osób fizycznych",
    // Biuro nie świadczy pomocy prawnej samo — opisy usług są bezosobowe albo wskazują adwokata
    note: "Pomoc prawną świadczy współpracujący z nami adwokat.",
    services: [
      { title: "Pełna obsługa prawna prowadzonych działalności gospodarczych", desc: "Bieżące wsparcie prawne na każdym etapie działania firmy, od rejestracji i zmian w KRS po codzienne decyzje." },
      { title: "Analizy prawne umów", desc: "Analiza umów z kontrahentami, najmu, leasingu i współpracy przed ich podpisaniem — adwokat wskazuje ryzykowne zapisy i kary umowne, które mogą kosztować najwięcej." },
      { title: "Porady w zakresie prawa gospodarczego", desc: "Konkretne odpowiedzi na pytania o spółki, odpowiedzialność wspólników, zmiany formy prawnej i obowiązki przedsiębiorcy." },
      { title: "Reprezentacja procesowa", desc: "Reprezentacja przed sądami i urzędami w sprawach gospodarczych, od windykacji należności po spory z kontrahentami — prowadzi ją adwokat, z którym współpracujemy. Obejmuje przygotowanie pism, pilnowanie terminów i prowadzenie sprawy do końca." },
       { title: "Upadłości konsumenckie", desc: "Dyskretna pomoc w przeprowadzeniu postępowania upadłościowego dla osób fizycznych — analiza sytuacji, przygotowanie wniosku, wsparcie na każdym etapie.", subtle: true },
    ],
  },
];
