import { Language } from '../types';

export const TRANSLATIONS = {
  pl: {
    nav: {
      brand: 'batory.studios',
      badge: 'web development',
      about: '<o mnie />',
      gallery: '<galeria />',
      form: '<kontakt />',
      contact: '<kontakt />',
    },
    hero: {
      kicker: 'Creative Engineering · UI/UX Design · Technical SEO',
      titlePrimary: 'Ekskluzywne witryny i systemy cyfrowe dla ambitnych marek.',
      subtitle:
        'Projektuję i wdrażam bezkompromisowe serwisy internetowe, luksusowe sklepy e-commerce oraz systemy projektowania. Każdy piksel podporządkowany jest konwersji, estetyce Awwwards oraz najwyższej pozycji w wyszukiwarce Google.',
      viewProjects: 'Zobacz wybrane realizacje',
      describeProject: 'Opisz wymarzoną stronę',
      videoLabel: 'Showreel prac batory.studios',
      videoPlaying: 'Odtwarzanie wideo',
      videoPaused: 'Pauza',
      mute: 'Wycisz dźwięk',
      unmute: 'Włącz dźwięk',
      stats: [
        { value: '100/100', label: 'Wydajność Google Lighthouse' },
        { value: '< 0.8s', label: 'Średni czas ładowania (LCP)' },
        { value: '100%', label: 'Autorski, czysty kod (Zero Slop)' },
        { value: 'Top 1%', label: 'Optymalizacja Core Web Vitals' },
      ],
    },
    projects: {
      kicker: 'Wybrane Realizacje',
      title: 'Projekty, które łączą rygor inżynierii z estetyką.',
      subtitle:
        'Każde wdrożenie to indywidualna architektura, zerowa tolerancja dla wolnego kodu oraz unikalna tożsamość wizualna.',
      filters: {
        all: 'Wszystkie projekty',
        creative: 'Strony wizerunkowe',
        ecommerce: 'E-Commerce',
        'design-system': 'Systemy projektowania',
      },
      viewCaseStudy: 'Szczegóły studium przypadku',
      liveDemo: 'Odwiedź stronę',
      sourceCode: 'Repozytorium GitHub',
      challengeLabel: 'Wyzwanie inżynieryjne',
      solutionLabel: 'Zastosowane rozwiązanie',
      resultsLabel: 'Mierzalne rezultaty',
      techStackLabel: 'Stack technologiczny',
      clientLabel: 'Klient',
      yearLabel: 'Rok realizacji',
      categoryLabel: 'Kategoria',
      closeModal: 'Zamknij podgląd (ESC)',
    },
    services: {
      kicker: 'Zakres Kompetencji',
      title: 'Kompletne rzemiosło cyfrowe od pierwszego szkicu po wdrożenie na chmurze.',
      subtitle:
        'Eliminuję zbędnych pośredników. Jako Senior Full-Stack Developer i UI/UX Designer łączę strategiczne myślenie biznesowe z techniczną precyzją.',
      items: [
        {
          index: '01',
          title: 'Dedykowane Strony Wizerunkowe & Portfolio',
          description:
            'Nietuzinkowe serwisy dla studiów architektonicznych, kancelarii, domów mody i marek premium. Płynne animacje na GPU, bezbłędna responsywność i typografia z najwyższej półki.',
          tags: ['React', 'Next.js', 'Tailwind CSS', 'WebGL & Motion', 'Headless CMS'],
        },
        {
          index: '02',
          title: 'Luksusowe Sklepy E-Commerce',
          description:
            'Szybkie, bezpieczne sklepy internetowe zoptymalizowane pod kątem maksymalnej wartości koszyka (AOV) i natychmiastowych zakupów na urządzeniach mobilnych.',
          tags: ['Headless Shopify', 'Stripe API', 'Zarządzanie Stanem', 'Filtrowanie Fazowe'],
        },
        {
          index: '03',
          title: 'Systemy Projektowania (Design Systems)',
          description:
            'Skalowalne biblioteki komponentów oparte na tokenach wzorniczych, z pełną dokumentacją Storybook i rygorystyczną dostępnością cyfrową (WCAG AAA).',
          tags: ['Figma Tokens', 'Atomic Design', 'Storybook', 'Testy Regresji Wizualnej'],
        },
        {
          index: '04',
          title: 'Architektura Technicznego SEO & Wydajność',
          description:
            'Kompleksowy audyt i wdrożenie semantyki HTML5, znaczników Schema.org, optymalizacji Core Web Vitals oraz strategii indeksowania w Google Search Console.',
          tags: ['Google Search Console', 'Schema.org JSON-LD', 'Core Web Vitals', 'OpenGraph'],
        },
      ],
    },
    inquiry: {
      kicker: 'Napisz do mnie',
      title: 'Nawiąż współpracę',
      subtitle:
        'Pokaż mi swoją wymarzoną stronę internetową. Opisz swój pomysł, cel, budżet, czas realizacji, a ja skontaktuję się z tobą na podany adres e-mail.',
      step1Title: '1. Jaki typ projektu planujesz?',
      step2Title: '2. Budżet i oczekiwany horyzont czasowy',
      step3Title: '3. Twoja wizja i opis zapytania',
      step4Title: '4. Dane kontaktowe',
      projectTypes: [
        { id: 'creative-brand', label: 'Strona Wizerunkowa / Portfolio', desc: 'Prestiżowa wizytówka cyfrowa i portfolio' },
        { id: 'ecommerce', label: 'Sklep E-Commerce', desc: 'Szybki sklep z dedykowanym koszykiem' },
        { id: 'design-system', label: 'System Projektowania / UI Kit', desc: 'Spójne komponenty dla platformy cyfrowej' },
        { id: 'webapp', label: 'Aplikacja Webowa / SaaS', desc: 'Dedykowana platforma z bazą danych i panelem' },
      ],
      budgetLabels: {
        starter: '15 000 — 25 000 PLN',
        standard: '25 000 — 45 000 PLN',
        enterprise: '45 000+ PLN (Bespoke)',
      },
      timelineLabels: {
        fast: '3-4 tygodnie (priorytet)',
        standard: '6-8 tygodni',
        flexible: 'Elastyczny termin',
      },
      visionPlaceholder:
        'Opisz czego potrzebujesz: np. Szukam nowoczesnej, minimalistycznej strony dla mojego studia. Zależy mi na szybkim czasie ładowania i świetnym wyglądzie na telefonach...',
      promptsHelp: 'Szybkie podpowiedzi jednym kliknięciem:',
      prompts: [
        'Minimalistyczna strona wizytówkowa z ciemnym tłem',
        'Sklep e-commerce z płatnościami online',
        'Przepisanie obecnej strony na nowoczesny stos technologiczny',
        'Dedykowana aplikacja webowa',
      ],
      nameLabel: 'Imię i nazwisko / Firma',
      namePlaceholder: 'np. Jan Kowalski / Studio Forma',
      emailLabel: 'Adres e-mail do kontaktu',
      emailPlaceholder: 'twoj.email@domena.com',
      submitBtn: 'Wyślij wiadomość',
      submittingBtn: 'Wysyłanie...',
      successTitle: 'Dziękuję za wiadomość!',
      successDesc:
        'Twoje zapytanie zostało pomyślnie wysłane. Skontaktuję się pod adresem',
      successEta: 'w ciągu 24 godzin.',
      sendAnother: 'Wyślij kolejną wiadomość',
      validationErrors: {
        name: 'Podaj imię lub nazwę firmy',
        email: 'Podaj poprawny adres e-mail (np. kontakt@twojadomena.pl)',
        description: 'Wpisz treść wiadomości (minimum 10 znaków)',
      },
    },
    seoInspector: {
      kicker: 'Gwarancja Jakości Kodu',
      title: 'Techniczne SEO & Wydajność bez tajemnic.',
      subtitle:
        'Każda linijka kodu tworzona przez batory.studios spełnia rygorystyczne normy Google Core Web Vitals oraz wytyczne Schema.org Rich Snippets.',
      tabs: {
        vitals: 'Wskaźniki Core Web Vitals',
        schema: 'Podgląd Schema.org JSON-LD',
        preview: 'Symulacja Google SERP Snippet',
      },
      vitalsList: [
        { metric: 'LCP (Largest Contentful Paint)', score: '0.6s', status: 'Doskonały', desc: 'Czas renderowania głównej zawartości witryny (norma Google: < 2.5s)' },
        { metric: 'FID / INP (Interaction to Next Paint)', score: '12ms', status: 'Doskonały', desc: 'Błyskawiczna reakcja interfejsu na kliknięcie użytkownika (norma Google: < 200ms)' },
        { metric: 'CLS (Cumulative Layout Shift)', score: '0.00', status: 'Idealny', desc: 'Zerowe przesunięcia elementów podczas ładowania strony (norma: < 0.1)' },
        { metric: 'SEO & Accessibility Score', score: '100/100', status: 'Certyfikowany', desc: 'Pełna zgodność ze standardami semantyki HTML5, ARIA i kontrastu' },
      ],
      googlePreviewTitle: 'batory.studios — Web Development & Design Engineering',
      googlePreviewUrl: 'https://batory.studios › web-development',
      googlePreviewDesc: 'Ekskluzywne portfolio batory.studios web development. Creative engineering, luksusowe strony wizerunkowe, e-commerce oraz systemy projektowania...',
      schemaCopyNotice: 'Dane strukturalne JSON-LD zostały automatycznie zaimplementowane w nagłówku strony dla robotów indeksujących Google.',
    },
    about: {
      kicker: 'O mnie',
      title: 'batory.studios - design & web development',
      bio:
        'Masz problem? Właśnie znalazłeś jego rozwiązanie. Strona internetowa to nie tylko dodatek do twojego projektu. To przede wszystkim jeden z filarów do dalszego rozwoju. A także moja pasja...',
      ideasLabel: 'Pomysły na stronę internetową',
      ideasSubtitle: 'Przeglądaj lub losuj inspiracje dla Twojego projektu:',
      nextIdea: 'Następny pomysł',
      prevIdea: 'Poprzedni pomysł',
      randomIdea: 'Losuj pomysł',
      useIdea: 'Wstaw do formularza',
      ideas: [
        {
          id: 'portfolio',
          quote: 'potrzebuję minimalistycznej strony portfolio',
          tag: 'Portfolio & Twórcy',
          details: 'Czysta typografia, duży nacisk na zdjęcia, błyskawiczne ładowanie i elegancki ciemny motyw.',
        },
        {
          id: 'ecommerce',
          quote: 'chcę nowoczesny sklep internetowy z płatnościami online',
          tag: 'E-Commerce & Sprzedaż',
          details: 'Bezpieczny koszyk, integracje z płatnościami online, powiadomienia e-mail i łatwy panel zamówień.',
        },
        {
          id: 'architecture',
          quote: 'szukam prestiżowej strony wizerunkowej dla studia architektonicznego',
          tag: 'Branding & Architektura',
          details: 'Siatki zdjęć wysokiej rozdzielczości, interaktywne prezentacje projektów i estetyka Awwwards.',
        },
        {
          id: 'webapp',
          quote: 'potrzebuję dedykowanej aplikacji webowej z panelem klienta i bazą danych',
          tag: 'Aplikacja Webowa & Baza Danych',
          details: 'Autoryzacja użytkowników, relacyjna baza danych, panele administracyjne i eksport raportów.',
        },
        {
          id: 'creative-3d',
          quote: 'zależy mi na interaktywnej stronie z płynnymi animacjami i elementami 3D',
          tag: 'Creative Web & Interakcja',
          details: 'Płynne animacje na GPU, interaktywne akcenty, nietuzinkowe przejścia i nowoczesny design.',
        },
        {
          id: 'seo-rewrite',
          quote: 'chcę odświeżyć starą stronę, przyspieszyć ładowanie i zoptymalizować SEO',
          tag: 'Optymalizacja & SEO',
          details: 'Wynik 100/100 Google Lighthouse, wdrożenie Schema.org JSON-LD i responsywność na smartfonach.',
        },
      ],
    },
    contact: {
      kicker: 'Nawiąż Współpracę',
      title: 'Porozmawiajmy o Twoim kolejnym projekcie.',
      subtitle: 'Niezależnie od tego, czy potrzebujesz nowej strony wizerunkowej, czy audytu obecnego rozwiązania.',
      directEmail: 'kontakt@batory.studios',
      copyEmail: 'Kopiuj e-mail',
      emailCopied: 'Skopiowano adres e-mail do schowka!',
      availability: 'Aktualny status: Dostępny na projekty w Q2/Q3 2026',
      location: 'Warszawa, Polska · Współpraca Globalna (Zdalnie)',
      socials: {
        github: 'GitHub Profil',
        linkedin: 'LinkedIn Sieć',
        x: 'Twitter / X',
      },
    },
    footer: {
      brand: 'batory.studios',
      rights: 'Wszelkie prawa zastrzeżone.',
      privacyPolicy: 'Polityka Prywatności',
      cookieSettings: 'Preferencje Cookies',
      backToTop: 'Powrót na górę',
    },
    cookies: {
      bannerText:
        'Ta strona korzysta z niezbędnych plików cookies w celu zapamiętania preferencji językowych oraz anonimowych pomiarów wydajności. Szanujemy Twoją prywatność zgodnie z RODO.',
      acceptAll: 'Zaakceptuj wszystkie',
      essentialOnly: 'Tylko niezbędne',
      customize: 'Dostosuj zgody',
      modalTitle: 'Zarządzanie Plikami Cookies',
      modalDesc: 'Dostosuj swoje preferencje dotyczące wykorzystywania plików cookies na batory.studios.',
      essentialName: 'Niezbędne pliki cookies (Zawsze aktywne)',
      essentialDesc: 'Wymagane do prawidłowego działania strony, zapamiętania preferencji języka i wyboru prywatności.',
      analyticsName: 'Analityczne pliki cookies (Google Analytics 4)',
      analyticsDesc: 'Pomagają zrozumieć ruch na stronie w sposób całkowicie zanonimizowany (IP Anonymization).',
      savePreferences: 'Zapisz moje preferencje',
    },
    privacy: {
      modalTitle: 'Polityka Prywatności & Ochrona Danych (RODO)',
      lastUpdated: 'Ostatnia aktualizacja: 20 października 2026 r.',
      sections: [
        {
          heading: '1. Administrator Danych Osobowych',
          content:
            'Administratorem Twoich danych osobowych jest batory.studios web development z siedzibą w Warszawie, Polska. W sprawach związanych z ochroną danych osobowych możesz skontaktować się bezpośrednio pod adresem e-mail: kontakt@batory.studios.',
        },
        {
          heading: '2. Zakres i Cel Przetwarzania Danych',
          content:
            'Dane przekazane w formularzu kontaktowym (imię, adres e-mail, treść zapytania) przetwarzane są wyłącznie w celu przygotowania oferty handlowej, odpowiedzi na zadane pytania oraz realizacji zlecenia (podstawa prawna: art. 6 ust. 1 lit. b oraz f RODO). Nie przekazujemy Twoich danych podmiotom trzecim ani brokerom danych.',
        },
        {
          heading: '3. Pliki Cookies i Narzędzia Analityczne',
          content:
            'Strona wykorzystuje localStorage do zapamiętania wybranego języka (PL/EN) oraz statusu zgody na cookies. W przypadku wyrażenia dobrowolnej zgody, strona może ładować zanonimizowane skrypty Google Analytics 4 z włączonym maskowaniem adresów IP.',
        },
        {
          heading: '4. Twoje Prawa na mocy RODO',
          content:
            'Przysługuje Ci prawo do wglądu w swoje dane, ich sprostowania, żądania usunięcia ("prawo do bycia zapomnianym"), ograniczenia przetwarzania oraz wniesienia sprzeciwu. W celu realizacji praw skontaktuj się z administratorem.',
        },
      ],
      closeBtn: 'Rozumiem i akceptuję',
    },
  },
  en: {
    nav: {
      brand: 'batory.studios',
      badge: 'web development',
      about: '<about />',
      gallery: '<gallery />',
      form: '<contact />',
      contact: '<contact />',
    },
    hero: {
      kicker: 'Creative Engineering · UI/UX Design · Technical SEO',
      titlePrimary: 'Bespoke web platforms engineered for ambitious brands.',
      subtitle:
        'Crafting uncompromising digital experiences, luxury e-commerce platforms, and scalable design systems. Every pixel engineered for peak conversion, Awwwards aesthetics, and Google search dominance.',
      viewProjects: 'Explore Selected Works',
      describeProject: 'Describe Dream Website',
      videoLabel: 'batory.studios showreel showcase',
      videoPlaying: 'Video Playing',
      videoPaused: 'Paused',
      mute: 'Mute Audio',
      unmute: 'Unmute Audio',
      stats: [
        { value: '100/100', label: 'Google Lighthouse Score' },
        { value: '< 0.8s', label: 'Largest Contentful Paint' },
        { value: '100%', label: 'Bespoke Clean Code (Zero Slop)' },
        { value: 'Top 1%', label: 'Core Web Vitals Metric' },
      ],
    },
    projects: {
      kicker: 'Selected Works',
      title: 'Projects merging engineering rigor with architectural aesthetics.',
      subtitle:
        'Each deployment is an individual architectural achievement: zero bloat, blazing velocity, and distinct typographic identity.',
      filters: {
        all: 'All Works',
        creative: 'Creative Websites',
        ecommerce: 'E-Commerce',
        'design-system': 'Design Systems',
      },
      viewCaseStudy: 'View Case Study',
      liveDemo: 'Live Experience',
      sourceCode: 'GitHub Repository',
      challengeLabel: 'Engineering Challenge',
      solutionLabel: 'Architectural Solution',
      resultsLabel: 'Measurable Outcomes',
      techStackLabel: 'Technology Stack',
      clientLabel: 'Client',
      yearLabel: 'Year',
      categoryLabel: 'Category',
      closeModal: 'Close Case Study (ESC)',
    },
    services: {
      kicker: 'Core Capabilities',
      title: 'Complete digital craft from first wireframe to cloud deployment.',
      subtitle:
        'Zero agency middlemen. As a Senior Full-Stack Developer and UI/UX Designer, I bridge business strategy with technical precision.',
      items: [
        {
          index: '01',
          title: 'Bespoke Creative Websites & Portfolios',
          description:
            'Avant-garde web presences for architecture ateliers, law practices, fashion houses, and premium brands. GPU-accelerated motion, responsive layouts, and editorial typography.',
          tags: ['React', 'Next.js', 'Tailwind CSS', 'WebGL & Motion', 'Headless CMS'],
        },
        {
          index: '02',
          title: 'Luxury E-Commerce Platforms',
          description:
            'Blazing-fast, conversion-focused commerce stores engineered for high average order values (AOV) and frictionless mobile checkout.',
          tags: ['Headless Shopify', 'Stripe API', 'Optimistic State', 'Faceted Filters'],
        },
        {
          index: '03',
          title: 'Scalable Design Systems',
          description:
            'Production-grade component libraries governed by design tokens, complete Storybook documentation, and strict WCAG AAA accessibility.',
          tags: ['Figma Tokens', 'Atomic Design', 'Storybook', 'Visual Regression'],
        },
        {
          index: '04',
          title: 'Technical SEO & Performance Architecture',
          description:
            'Comprehensive audit and implementation of HTML5 semantics, Schema.org rich snippets, Core Web Vitals optimization, and Google Search Console dominance.',
          tags: ['Google Search Console', 'Schema.org JSON-LD', 'Core Web Vitals', 'OpenGraph'],
        },
      ],
    },
    inquiry: {
      kicker: 'Interactive Project Configurator',
      title: 'Start a collaboration',
      subtitle:
        'Show me your dream website. Describe your idea, goals, budget, timeline, and I will get back to you at the provided email address.',
      step1Title: '1. What type of project are you building?',
      step2Title: '2. Budget tier & timeline target',
      step3Title: '3. Your project vision and goals',
      step4Title: '4. Contact information',
      projectTypes: [
        { id: 'creative-brand', label: 'Bespoke Creative Showcase', desc: 'Prestige digital presence and portfolio' },
        { id: 'ecommerce', label: 'Luxury E-Commerce Store', desc: 'Headless commerce with custom checkout' },
        { id: 'design-system', label: 'Enterprise Design System', desc: 'Scalable UI components for growing teams' },
        { id: 'webapp', label: 'Full-Stack Web Application', desc: 'Tailored SaaS platform with database and auth' },
      ],
      budgetLabels: {
        starter: '€4,000 — €7,000',
        standard: '€7,000 — €15,000',
        enterprise: '€15,000+ (Bespoke)',
      },
      timelineLabels: {
        fast: '3-4 weeks (Priority)',
        standard: '6-8 weeks',
        flexible: 'Flexible timeline',
      },
      visionPlaceholder:
        'Tell me about your project: e.g., Looking for a minimalist dark-themed Awwwards-style website for an architectural studio. Crucial requirements are sub-second loading speeds, dynamic inquiry form, and top-tier Google SEO...',
      promptsHelp: 'One-click vision inspirations:',
      prompts: [
        'Minimalist e-commerce with Apple Pay and instant checkout',
        'Monochrome studio portfolio with subtle 3D product animations',
        'Enterprise design system strictly adhering to WCAG AAA',
        'Performance rewrite of legacy slow stack into modern React + Tailwind',
      ],
      nameLabel: 'Your Name / Company',
      namePlaceholder: 'e.g., Alex Vance / Atelier Studio',
      emailLabel: 'Contact Email Address',
      emailPlaceholder: 'you@domain.com',
      submitBtn: 'Submit Project Inquiry',
      submittingBtn: 'Encrypting & Transmitting...',
      successTitle: 'Inquiry Successfully Received',
      successDesc:
        'Your project brief has been recorded. I will review the architecture requirements and respond directly to',
      successEta: 'within 24 hours.',
      sendAnother: 'Configure Another Project',
      validationErrors: {
        name: 'Please provide your name or company',
        email: 'Please provide a valid email address',
        description: 'Please describe your project (minimum 10 characters)',
      },
    },
    seoInspector: {
      kicker: 'Engineering Rigor',
      title: 'Technical SEO & Performance verified.',
      subtitle:
        'Every single line of code built by batory.studios complies with Google Core Web Vitals and Schema.org rich search indexing guidelines.',
      tabs: {
        vitals: 'Core Web Vitals Metrics',
        schema: 'Schema.org JSON-LD Output',
        preview: 'Google SERP Snippet Preview',
      },
      vitalsList: [
        { metric: 'LCP (Largest Contentful Paint)', score: '0.6s', status: 'Excellent', desc: 'Main content render time (Google benchmark: < 2.5s)' },
        { metric: 'FID / INP (Interaction to Next Paint)', score: '12ms', status: 'Instantaneous', desc: 'UI responsiveness to first user gesture (Google benchmark: < 200ms)' },
        { metric: 'CLS (Cumulative Layout Shift)', score: '0.00', status: 'Flawless', desc: 'Layout stability across load phases (Google benchmark: < 0.1)' },
        { metric: 'SEO & Accessibility Score', score: '100/100', status: 'Certified', desc: 'Strict semantic HTML5, contrast, and ARIA markup compliance' },
      ],
      googlePreviewTitle: 'batory.studios — Web Development & Design Engineering',
      googlePreviewUrl: 'https://batory.studios › web-development',
      googlePreviewDesc: 'High-end monochrome web development, bespoke luxury digital platforms, and technical SEO architecture by batory.studios...',
      schemaCopyNotice: 'JSON-LD structured data is automatically injected into document head for Google crawlers.',
    },
    about: {
      kicker: 'About Me',
      title: 'batory.studios - design & web development',
      bio:
        "Got a problem? You just found the solution. A website is more than just an add-on to your project. Above all, it's one of the pillars of future growth. And it's also my passion...",
      ideasLabel: 'Website Ideas & Inspirations',
      ideasSubtitle: 'Browse or shuffle project inspirations:',
      nextIdea: 'Next idea',
      prevIdea: 'Previous idea',
      randomIdea: 'Shuffle idea',
      useIdea: 'Use in contact form',
      ideas: [
        {
          id: 'portfolio',
          quote: 'I need a minimalist portfolio website',
          tag: 'Portfolio & Creators',
          details: 'Clean editorial typography, emphasis on visuals, sub-second velocity, and bespoke dark aesthetics.',
        },
        {
          id: 'ecommerce',
          quote: 'I want a modern online store with online payments',
          tag: 'E-Commerce & Commerce',
          details: 'Secure checkout, online payments integration, transactional emails, and orders hub.',
        },
        {
          id: 'architecture',
          quote: 'Looking for a prestige digital presence for an architecture atelier',
          tag: 'Branding & Architecture',
          details: 'High-res image grids, architectural project showcases, and award-winning minimalist layout.',
        },
        {
          id: 'webapp',
          quote: 'I need a custom web application with a client dashboard and database',
          tag: 'Web Application & Database',
          details: 'User authentication, relational database structure, administrative control panel, and data exports.',
        },
        {
          id: 'creative-3d',
          quote: 'Looking for an interactive website with smooth GPU animations and 3D details',
          tag: 'Creative Web & Interaction',
          details: 'GPU-accelerated animations, interactive accents, smooth spatial transitions, and modern design.',
        },
        {
          id: 'seo-rewrite',
          quote: 'I want to modernize an existing slow site, boost speed, and maximize Google SEO',
          tag: 'Performance & Technical SEO',
          details: '100/100 Google Lighthouse velocity, rich Schema.org JSON-LD snippets, and mobile touch optimization.',
        },
      ],
    },
    contact: {
      kicker: 'Get In Touch',
      title: "Let's build something extraordinary together.",
      subtitle: 'Available for bespoke projects, architectural design systems, and high-performance rewrites.',
      directEmail: 'kontakt@batory.studios',
      copyEmail: 'Copy Email',
      emailCopied: 'Email copied to clipboard!',
      availability: 'Current availability: Booking Q2/Q3 2026',
      location: 'Warsaw, Poland · Global Remote Engagements',
      socials: {
        github: 'GitHub Profile',
        linkedin: 'LinkedIn Network',
        x: 'Twitter / X',
      },
    },
    footer: {
      brand: 'batory.studios',
      rights: 'All rights reserved.',
      privacyPolicy: 'Privacy Policy (GDPR)',
      cookieSettings: 'Cookie Preferences',
      backToTop: 'Back to top',
    },
    cookies: {
      bannerText:
        'This website uses essential cookies for language persistence and anonymous performance tracking. We respect your privacy according to GDPR standards.',
      acceptAll: 'Accept All',
      essentialOnly: 'Essential Only',
      customize: 'Manage Cookies',
      modalTitle: 'Cookie Consent Management',
      modalDesc: 'Customize your data preferences on batory.studios.',
      essentialName: 'Strictly Essential Cookies (Always Active)',
      essentialDesc: 'Required for core website functionality, language persistence, and security.',
      analyticsName: 'Analytics Cookies (Google Analytics 4)',
      analyticsDesc: 'Assists in anonymous performance measurement with full IP anonymization.',
      savePreferences: 'Save Preferences',
    },
    privacy: {
      modalTitle: 'Privacy Policy & GDPR Compliance',
      lastUpdated: 'Last updated: October 20, 2026',
      sections: [
        {
          heading: '1. Data Controller',
          content:
            'The data controller is batory.studios web development, based in Warsaw, Poland. For any data protection questions or requests, you can contact me directly at kontakt@batory.studios.',
        },
        {
          heading: '2. Purpose and Scope of Processing',
          content:
            'Contact data (name, email address, project brief) submitted via the project configurator is processed solely to prepare commercial proposals and execute contracted work (GDPR Art. 6(1)(b) and (f)). Your information is never sold or shared with third-party advertisers.',
        },
        {
          heading: '3. Cookies & Analytics Architecture',
          content:
            'This website uses browser localStorage to store language settings (PL/EN) and cookie preferences. When enabled by user consent, privacy-respecting Google Analytics 4 runs with strict IP masking enabled.',
        },
        {
          heading: '4. Your Rights Under GDPR',
          content:
            'You retain the right to access your data, request rectification, demand complete erasure ("right to be forgotten"), restrict processing, and lodge complaints with national supervisory authorities.',
        },
      ],
      closeBtn: 'I Understand and Accept',
    },
  },
};
