import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'arcane-monolith',
    slug: 'arcane-studio',
    title: 'Arcane Studio // Spatial Architecture',
    category: 'creative',
    categoryLabel: {
      pl: 'Strona Kreatywna & Portfolio',
      en: 'Creative Website & Showcase',
    },
    client: 'Arcane Architecture Zurich',
    year: '2025',
    summary: {
      pl: 'Monolityczna platforma wizerunkowa dla szwajcarskiego studia architektonicznego, łącząca brutalistyczną typografię z interaktywnymi przejściami WebGL.',
      en: 'Monolithic digital flagship for an avant-garde Swiss architectural atelier, combining high-contrast typography with fluid WebGL transitions.',
    },
    challenge: {
      pl: 'Stworzenie bezkompromisowej strony wizerunkowej o czasie ładowania poniżej 0.8s, bez utraty jakości wielkoformatowych renderów i płynnych animacji 60 FPS.',
      en: 'Deliver an uncompromising editorial web presence with sub-0.8s initial load times while rendering heavy architectural photography at 60 FPS.',
    },
    solution: {
      pl: 'Wdrożenie zoptymalizowanej kompozycji React i Tailwind z adaptacyjnym ładowaniem mediów, mikro-interakcjami oraz architekturą headless.',
      en: 'Engineered a bespoke React and Tailwind architecture with adaptive media streaming, GPU-accelerated micro-interactions, and headless CMS integration.',
    },
    metrics: {
      pl: [
        { label: 'Czas ładowania LCP', value: '0.62s' },
        { label: 'Wzrost zapytań o ofertę', value: '+184%' },
        { label: 'Średni czas sesji', value: '4m 12s' },
      ],
      en: [
        { label: 'LCP Load Time', value: '0.62s' },
        { label: 'Inbound Inquiries', value: '+184%' },
        { label: 'Avg Session Duration', value: '4m 12s' },
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'WebGL', 'GSAP', 'Next.js'],
    imageUrl: '/src/assets/images/portfolio_creative_agency_1792496497155.jpg',
    liveUrl: 'https://arcane-monolith.demo',
    repoUrl: 'https://github.com/batorstudio/arcane-architecture',
  },
  {
    id: 'aurelien-horlogerie',
    slug: 'aurelien-commerce',
    title: 'Aurélien Haute Horlogerie',
    category: 'ecommerce',
    categoryLabel: {
      pl: 'Luksusowy E-Commerce',
      en: 'Luxury E-Commerce',
    },
    client: 'Aurélien Geneve',
    year: '2025',
    summary: {
      pl: 'Ekskluzywny butik e-commerce dla szwajcarskiej manufaktury zegarków z interaktywnym konfiguratorem kopert i mechanizmów oraz integracją Stripe.',
      en: 'Bespoke luxury commerce platform for independent Swiss watchmakers, featuring custom casing configurator and frictionless checkout.',
    },
    challenge: {
      pl: 'Zaprojektowanie prestiżowego doświadczenia zakupowego odzwierciedlającego luksus produktów o wartości przekraczającej 15 000 EUR przy 100% bezpieczeństwie transakcji.',
      en: 'Craft an ultra-refined shopping experience matching the prestige of timepieces valued at €18,500+ with ironclad transaction security.',
    },
    solution: {
      pl: 'Monochromatyczny, purystyczny interfejs, błyskawiczna koszykowa architektura stanowa, zaawansowane filtry i rygorystyczna ochrona danych klienta.',
      en: 'Monochromatic, purist editorial UI with instant optimistic state cart updates, faceted precision filters, and strict GDPR compliance.',
    },
    metrics: {
      pl: [
        { label: 'Wskaźnik konwersji (CR)', value: '3.8%' },
        { label: 'Wartość koszyka (AOV)', value: '€19,400' },
        { label: 'Wynik Lighthouse', value: '99/100' },
      ],
      en: [
        { label: 'Conversion Rate (CR)', value: '3.8%' },
        { label: 'Average Order Value', value: '€19,400' },
        { label: 'Lighthouse Score', value: '99/100' },
      ],
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Shopify Storefront API', 'Stripe', 'Node.js'],
    imageUrl: '/src/assets/images/portfolio_luxury_commerce_1792496498071.jpg',
    liveUrl: 'https://aurelien-horlogerie.demo',
    repoUrl: 'https://github.com/batorstudio/aurelien-storefront',
  },
  {
    id: 'onyx-design-system',
    slug: 'onyx-ui',
    title: 'Onyx Enterprise Design System',
    category: 'design-system',
    categoryLabel: {
      pl: 'System Projektowania & UI Kit',
      en: 'Design System & UI Kit',
    },
    client: 'Vanguard FinTech Group',
    year: '2024',
    summary: {
      pl: 'Kompletny system wzornictwa i biblioteka komponentów React/TypeScript dla platformy analitycznej operującej na miliardowych wolumenach danych.',
      en: 'Full-scale design system and enterprise React component library powering high-frequency financial analytics and fintech trading desks.',
    },
    challenge: {
      pl: 'Ujednolicenie 14 rozproszonych aplikacji wewnętrznych oraz wprowadzenie rygorystycznych tokenów projektowych i zgodności z WCAG AAA.',
      en: 'Unify 14 fragmented internal applications while enforcing mathematical token hierarchy and strict WCAG AAA accessibility compliance.',
    },
    solution: {
      pl: 'Architektura bezgłowych komponentów (headless), standaryzacja tokenów CSS, automatyczne testy regresji wizualnej i dokumentacja Storybook.',
      en: 'Built a modular headless component architecture with automated visual regression tests, token pipelines, and comprehensive Storybook documentation.',
    },
    metrics: {
      pl: [
        { label: 'Czas dostarczania widoków', value: '-65%' },
        { label: 'Zgodność z dostępnością', value: 'WCAG AAA' },
        { label: 'Komponenty w bibliotece', value: '84+' },
      ],
      en: [
        { label: 'Velocity Increase', value: '+65%' },
        { label: 'Accessibility Rating', value: 'WCAG AAA' },
        { label: 'Battle-Tested Tokens', value: '84+' },
      ],
    },
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Radix UI', 'Storybook', 'Figma Tokens'],
    imageUrl: '/src/assets/images/portfolio_design_system_1792496498204.jpg',
    liveUrl: 'https://onyx-tokens.demo',
    repoUrl: 'https://github.com/batorstudio/onyx-system',
  },
];
