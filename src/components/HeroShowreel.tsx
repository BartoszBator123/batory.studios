import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'motion/react';
import {
  Search,
  Mic,
  Camera,
  MoreVertical,
  X,
  Image as ImageIcon,
  PlaySquare,
  Newspaper,
  MapPin,
  Send,
} from 'lucide-react';
import { Language } from '../types';

interface HeroShowreelProps {
  language: Language;
  onTypingComplete?: () => void;
}

type SceneId = 'search' | 'results' | 'message';

interface SearchResultItem {
  id: string;
  urlMain: string;
  urlPath: string;
  siteLine?: string;
  title: string;
  snippet: string;
  showFavicon?: boolean;
  isPrimary?: boolean;
}

const SEARCH_CONTENT: Record<
  Language,
  {
    phrase: string;
    filters: {
      all: string;
      images: string;
      videos: string;
      news: string;
      maps: string;
      more: string;
      tools: string;
    };
    stats: string;
    results: SearchResultItem[];
  }
> = {
  pl: {
    phrase: 'szybkie i estetyczne strony internetowe',
    filters: {
      all: 'Wszystko',
      images: 'Grafika',
      videos: 'Wideo',
      news: 'Wiadomości',
      maps: 'Mapy',
      more: 'Więcej',
      tools: 'Narzędzia',
    },
    stats: 'Około 1 180 000 wyników (0,38 s)',
    results: [
      {
        id: 'main',
        urlMain: 'https://batory.studios',
        urlPath: '› tworzenie-stron',
        siteLine: 'batory.studios › Strony internetowe',
        title: 'Batory Studios – Szybkie i estetyczne strony internetowe | Agencja Web',
        snippet:
          'Masz problem? Właśnie znalazłeś jego rozwiązanie. Strona internetowa to nie tylko dodatek do twojego projektu. To przede wszystkim jeden z filarów do dalszego rozwoju. Tworzymy szybkie i estetyczne witryny, które zachwycają designem i szybkością działania...',
        showFavicon: true,
        isPrimary: true,
      },
      {
        id: 'portfolio',
        urlMain: 'https://www.batory.studios',
        urlPath: '› portfolio',
        title: 'Szybkie i estetyczne strony www - batory.studios',
        snippet:
          'Estetyczny design połączony z technicznym mistrzostwem. Sprawdź, dlaczego nasze realizacje osiągają najwyższe wyniki w Google PageSpeed Insights i przyciągają klientów.',
      },
      {
        id: 'blog',
        urlMain: 'https://batory.studios',
        urlPath: '› blog',
        title: 'Jak stworzyć szybką i estetyczną stronę internetową? – Batory Studios',
        snippet:
          'Praktyczny przewodnik po nowoczesnych technologiach webowych, minimalizmie i optymalizacji ładowania, które realnie zwiększają konwersję Twojego biznesu.',
      },
    ],
  },
  en: {
    phrase: 'fast and aesthetic websites',
    filters: {
      all: 'All',
      images: 'Images',
      videos: 'Videos',
      news: 'News',
      maps: 'Maps',
      more: 'More',
      tools: 'Tools',
    },
    stats: 'About 1,180,000 results (0.38 s)',
    results: [
      {
        id: 'main',
        urlMain: 'https://batory.studios',
        urlPath: '› web-development',
        siteLine: 'batory.studios › Websites',
        title: 'Batory Studios – Fast and aesthetic websites | Web Agency',
        snippet:
          'Have a problem? You just found the solution. A website is not just an add-on to your project. Above all, it is one of the pillars for further growth. We craft fast and aesthetic websites designed for clarity and performance...',
        showFavicon: true,
        isPrimary: true,
      },
      {
        id: 'portfolio',
        urlMain: 'https://www.batory.studios',
        urlPath: '› portfolio',
        title: 'Fast and aesthetic websites - batory.studios',
        snippet:
          'Aesthetic design paired with technical precision. See why our builds consistently score at the top of Google PageSpeed Insights and turn visitors into clients.',
      },
      {
        id: 'blog',
        urlMain: 'https://batory.studios',
        urlPath: '› blog',
        title: 'How to build a fast and aesthetic website? – Batory Studios',
        snippet:
          'A practical guide to modern web engineering, minimalist layouts, and load-time optimization that measurably improve business conversions.',
      },
    ],
  },
};

/**
 * Exact monochrome white Google wordmark (2015+ Product Sans proportions)
 * rendered with crisp mathematical vector geometry in a 272x92 viewBox.
 */
const GoogleWordmark: React.FC<{ className?: string }> = ({
  className = 'w-[180px] xs:w-[210px] sm:w-[260px] md:w-[282px] h-auto select-none pointer-events-none',
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `google-e-mask-${uid}`;
  const clipId = `google-e-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 272 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Google"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          <rect x="224" y="22" width="52" height="54" fill="white" />
          <ellipse cx="250.0" cy="48.3" rx="11.6" ry="12.9" fill="black" />
          <polygon points="250.0,48.3 276,38.0 276,65.5 256,55.0" fill="black" />
        </mask>
        <clipPath id={clipId}>
          <ellipse cx="250.0" cy="48.3" rx="20.8" ry="21.2" />
        </clipPath>
      </defs>

      {/* G */}
      <path
        d="M34.5,32.5 H66.4 A32.25,32.25 0 0 1 66.49,41.3 A32.25,32.25 0 1 1 58.47,15.67 L51.59,21.86 A23,23 0 1 0 57.14,41.3 H34.5 Z"
        fill="#FFFFFF"
      />

      {/* o (first) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M94.0,27.1 A21.4,21.2 0 1 1 94.0,69.5 A21.4,21.2 0 1 1 94.0,27.1 Z M94.0,35.4 A12.1,12.9 0 1 0 94.0,61.2 A12.1,12.9 0 1 0 94.0,35.4 Z"
        fill="#FFFFFF"
      />

      {/* o (second) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M141.2,27.1 A21.4,21.2 0 1 1 141.2,69.5 A21.4,21.2 0 1 1 141.2,27.1 Z M141.2,35.4 A12.1,12.9 0 1 0 141.2,61.2 A12.1,12.9 0 1 0 141.2,35.4 Z"
        fill="#FFFFFF"
      />

      {/* g */}
      <g fill="#FFFFFF">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M187.4,27.1 A20.6,21.2 0 1 1 187.4,69.5 A20.6,21.2 0 1 1 187.4,27.1 Z M187.4,35.4 A11.4,12.9 0 1 0 187.4,61.2 A11.4,12.9 0 1 0 187.4,35.4 Z"
        />
        <path d="M198.8,28.4 H208.0 V67.2 A20.6,20.6 0 0 1 169.21,76.87 L177.33,72.55 A11.4,11.4 0 0 0 198.8,67.2 Z" />
      </g>

      {/* l */}
      <rect x="214.5" y="6.8" width="9.2" height="62.7" fill="#FFFFFF" />

      {/* e */}
      <g mask={`url(#${maskId})`}>
        <ellipse cx="250.0" cy="48.3" rx="20.8" ry="21.2" fill="#FFFFFF" />
      </g>
      <g clipPath={`url(#${clipId})`}>
        <g transform="rotate(-22.5 250.0 48.3)">
          <rect x="230.0" y="43.8" width="44.0" height="8.2" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
};

const MESSAGE_SCENE_CONTENT: Record<
  Language,
  {
    headline: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    descLabel: string;
    descPrefix: string;
    descTyped: string;
    submitBtn: string;
  }
> = {
  pl: {
    headline: 'Jedna wiadomość',
    subtitle: 'Setki rozwiązań',
    emailLabel: 'Adres e-mail',
    emailPlaceholder: 'twoj.email@domena.com',
    descLabel: 'Opis Twojego pomysłu',
    descPrefix:
      'Chcę stronę z czytelnym tekstem, sporo zdjęć, szybkie ładowanie się strony. Nie mam większego pomysłu, proszę aby zaproponować coś dla ',
    descTyped: 'strony sklepu internetowego z planszówkami',
    submitBtn: 'Wyślij wiadomość',
  },
  en: {
    headline: 'One message',
    subtitle: 'Hundreds of solutions',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@domain.com',
    descLabel: 'Describe your ideas',
    descPrefix:
      "I want a website with clear text, plenty of photos, and fast loading speed. I don't have a concrete concept yet, so please suggest something for ",
    descTyped: 'a board game online store',
    submitBtn: 'Submit Project Inquiry',
  },
};

const ArrowCursorSvg: React.FC = () => (
  <svg
    width="15"
    height="22"
    viewBox="0 0 15 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[15.4px] h-[23.1px] block"
    style={{ transform: 'translate(-1.54px, -1.54px)' }}
  >
    <path
      d="M1.5 1.5V16.8L5.1 13.3L7.8 19.3L9.9 18.4L7.2 12.5H12.3L1.5 1.5Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M1.5 1.5V16.8L5.1 13.3L7.8 19.3L9.9 18.4L7.2 12.5H12.3L1.5 1.5Z"
      fill="#000000"
    />
  </svg>
);

const HandCursorSvg: React.FC = () => (
  <svg
    width="18"
    height="22"
    viewBox="0 0 18 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[18.7px] h-[23.1px] block"
    style={{ transform: 'translate(-6.82px, -1.65px)' }}
  >
    {/* Crisp outer white border */}
    <path
      d="M5.2 2.4C5.2 1.5 5.9 1.0 6.6 1.0C7.3 1.0 8.0 1.5 8.0 2.4V8.5H9.1C9.8 8.5 10.4 9.0 10.5 9.6H11.5C12.2 9.6 12.8 10.1 12.9 10.7H13.7C14.5 10.7 15.2 11.3 15.2 12.1V15.3C15.2 18.1 13.0 20.3 10.2 20.3H7.4C5.6 20.3 4.0 19.2 3.3 17.6L1.7 13.8C1.3 12.9 1.7 11.9 2.6 11.5C3.4 11.2 4.3 11.5 4.7 12.3L5.2 13.2V2.4Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* Crisp black body */}
    <path
      d="M5.2 2.4C5.2 1.5 5.9 1.0 6.6 1.0C7.3 1.0 8.0 1.5 8.0 2.4V8.5H9.1C9.8 8.5 10.4 9.0 10.5 9.6H11.5C12.2 9.6 12.8 10.1 12.9 10.7H13.7C14.5 10.7 15.2 11.3 15.2 12.1V15.3C15.2 18.1 13.0 20.3 10.2 20.3H7.4C5.6 20.3 4.0 19.2 3.3 17.6L1.7 13.8C1.3 12.9 1.7 11.9 2.6 11.5C3.4 11.2 4.3 11.5 4.7 12.3L5.2 13.2V2.4Z"
      fill="#000000"
    />
    {/* Subtle white knuckle lines matching real OS pointer */}
    <path
      d="M8.0 8.5V12.2M10.5 9.6V12.4M12.9 10.7V12.9"
      stroke="#FFFFFF"
      strokeWidth="0.95"
      strokeLinecap="round"
    />
  </svg>
);

const getOffsetWithin = (el: HTMLElement, ancestor: HTMLElement) => {
  let x = 0;
  let y = 0;
  let current: HTMLElement | null = el;
  while (current && current !== ancestor) {
    x += current.offsetLeft;
    y += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return { x, y };
};

/**
 * Scene 02 — Full-viewport seamless monochrome Google Search results canvas,
 * resting directly beneath the site navbar on #050505 without browser top chrome.
 */
const BrowserResultsScene: React.FC<{
  language: Language;
  reducedMotion: boolean;
  onLinkClick?: () => void;
}> = ({ language, reducedMotion, onLinkClick }) => {
  const content = SEARCH_CONTENT[language];
  const sceneRef = useRef<HTMLDivElement>(null);
  const primaryLinkRef = useRef<HTMLSpanElement>(null);
  const onLinkClickRef = useRef(onLinkClick);

  useEffect(() => {
    onLinkClickRef.current = onLinkClick;
  }, [onLinkClick]);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [cursorReady, setCursorReady] = useState(false);
  const [isHoveringLink, setIsHoveringLink] = useState(reducedMotion);
  const [isClicking, setIsClicking] = useState(false);
  const [showRipple, setShowRipple] = useState(false);

  useLayoutEffect(() => {
    const sceneEl = sceneRef.current;
    const linkEl = primaryLinkRef.current;
    if (!sceneEl || !linkEl) return;

    const sceneW = sceneEl.clientWidth;
    const sceneH = sceneEl.clientHeight;
    const offset = getOffsetWithin(linkEl, sceneEl);
    const linkLeft = offset.x;
    const linkTop = offset.y;
    const linkWidth = linkEl.offsetWidth;
    const linkHeight = linkEl.offsetHeight;

    // Land comfortably on the visible letters of the primary link across all viewports
    const targetX = linkLeft + Math.min(linkWidth * 0.34, 210);
    const targetY = linkTop + Math.min(linkHeight * 0.58, 18);

    if (reducedMotion) {
      cursorX.set(targetX);
      cursorY.set(targetY);
      setIsHoveringLink(true);
      setCursorReady(true);
      return;
    }

    // Screen-scaled starting distance so travel + click completes cleanly in exactly 1.0s
    const travelDist = Math.max(92, Math.min(240, Math.min(sceneW, sceneH) * 0.27));
    const startX = Math.max(16, Math.min(sceneW - 24, targetX + travelDist * 0.72));
    const startY = Math.max(84, Math.min(sceneH - 28, targetY + travelDist * 0.69));

    cursorX.set(startX);
    cursorY.set(startY);
    setIsHoveringLink(false);
    setIsClicking(false);
    setShowRipple(false);
    setCursorReady(true);

    let enteredLink = false;
    const checkHover = () => {
      if (enteredLink) return;
      const cx = cursorX.get();
      const cy = cursorY.get();
      if (
        cx >= linkLeft - 2 &&
        cx <= linkLeft + linkWidth + 2 &&
        cy >= linkTop - 2 &&
        cy <= linkTop + linkHeight + 2
      ) {
        enteredLink = true;
        setIsHoveringLink(true);
      }
    };

    let controlsX: ReturnType<typeof animate> | null = null;
    let controlsY: ReturnType<typeof animate> | null = null;
    let hoverTimer: number | null = null;
    let pressTimer: number | null = null;
    let releaseTimer: number | null = null;
    let nextSceneTimer: number | null = null;

    // Wait 0.5s before starting the 1.0s cursor travel + click sequence
    const startTimer = window.setTimeout(() => {
      // Total sequence after delay: 0ms -> 760ms travel, 780ms press, 900ms release (1.0s feel)
      controlsX = animate(cursorX, targetX, {
        duration: 0.76,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: checkHover,
      });
      controlsY = animate(cursorY, targetY, {
        duration: 0.76,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: checkHover,
      });

      hoverTimer = window.setTimeout(() => {
        enteredLink = true;
        setIsHoveringLink(true);
      }, 760);

      pressTimer = window.setTimeout(() => {
        setIsClicking(true);
        setShowRipple(true);
      }, 780);

      releaseTimer = window.setTimeout(() => {
        setIsClicking(false);
      }, 900);

      // Advance to Scene 03 right after the click settles
      nextSceneTimer = window.setTimeout(() => {
        onLinkClickRef.current?.();
      }, 1060);
    }, 500);

    return () => {
      window.clearTimeout(startTimer);
      controlsX?.stop();
      controlsY?.stop();
      if (hoverTimer !== null) window.clearTimeout(hoverTimer);
      if (pressTimer !== null) window.clearTimeout(pressTimer);
      if (releaseTimer !== null) window.clearTimeout(releaseTimer);
      if (nextSceneTimer !== null) window.clearTimeout(nextSceneTimer);
    };
  }, [language, reducedMotion, cursorX, cursorY]);

  return (
    <motion.div
      ref={sceneRef}
      key="scene-results"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: '85%',
              transition: { duration: 0.82, ease: [0.4, 0, 0.2, 1] },
            }
      }
      transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 w-full h-full bg-transparent pt-[72px] sm:pt-[80px] md:pt-[84px] flex flex-col pointer-events-none select-none overflow-hidden"
    >
      {/* Google Search Header */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="w-full pb-3 sm:pb-4 px-4 sm:px-6 md:px-10 lg:px-14 flex items-center gap-4 sm:gap-6 shrink-0"
      >
        <div className="flex items-center gap-4 sm:gap-8 md:gap-10 flex-1 min-w-0">
          <div className="w-[74px] sm:w-[92px] md:w-[104px] shrink-0 flex items-center">
            <GoogleWordmark className="w-full h-auto" />
          </div>

          <div className="flex-1 max-w-[620px] h-[44px] sm:h-[48px] rounded-full bg-[#111113] border border-[#2c2c32] px-4 sm:px-5 flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="flex-1 min-w-0 text-[13.5px] sm:text-[15px] text-white font-normal truncate whitespace-nowrap">
              {content.phrase}
            </span>
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 text-[#a1a1aa]">
              <X className="hidden sm:block w-3.5 h-3.5 text-[#71717a]" strokeWidth={1.9} />
              <span className="hidden sm:block w-px h-4 bg-[#2c2c32]" />
              <Mic className="w-[17px] h-[17px]" strokeWidth={1.85} />
              <Camera className="w-[17px] h-[17px]" strokeWidth={1.85} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filter Tabs Row (full-width hairline divider + subtle load sweep) */}
      <div className="relative w-full border-b border-white/[0.06] px-4 sm:px-6 md:px-10 lg:px-14 shrink-0">
        <div className="md:pl-[144px] flex items-center gap-5 sm:gap-6 text-[12px] sm:text-[13px] text-[#71717a] overflow-x-hidden whitespace-nowrap">
          <span className="flex items-center gap-1.5 text-white font-medium pb-3 border-b-[2px] border-white -mb-px shrink-0">
            <Search className="w-3.5 h-3.5" strokeWidth={2.1} />
            <span>{content.filters.all}</span>
          </span>
          <span className="flex items-center gap-1.5 pb-3 shrink-0">
            <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>{content.filters.images}</span>
          </span>
          <span className="flex items-center gap-1.5 pb-3 shrink-0">
            <PlaySquare className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>{content.filters.videos}</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5 pb-3 shrink-0">
            <Newspaper className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>{content.filters.news}</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 pb-3 shrink-0">
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>{content.filters.maps}</span>
          </span>
          <span className="hidden lg:flex items-center gap-1 pb-3 shrink-0">
            <MoreVertical className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>{content.filters.more}</span>
          </span>
          <span className="hidden md:inline-block pb-3 ml-2 shrink-0 text-[#52525b]">
            {content.filters.tools}
          </span>
        </div>

        {/* Subtle loading line sweep along the tab divider */}
        {!reducedMotion && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0.75 }}
            animate={{ scaleX: 1, opacity: [0.75, 0.75, 0] }}
            transition={{ duration: 0.58, times: [0, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="absolute bottom-[-1px] left-0 right-0 h-[1px] bg-white/75"
          />
        )}
      </div>

      {/* Search Results List */}
      <div className="flex-1 min-h-0 w-full px-4 sm:px-6 md:px-10 lg:px-14 pt-4 sm:pt-5 pb-16 overflow-hidden">
        <div className="md:pl-[144px]">
          <div className="max-w-[660px]">
            {/* Result count */}
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.08, duration: 0.35 }}
              className="text-[11.5px] sm:text-[12px] text-[#52525b] font-mono mb-6 sm:mb-7"
            >
              {content.stats}
            </motion.p>

            {/* Results (strictly without the 4 sitelinks section) */}
            <div className="space-y-8 sm:space-y-9">
              {content.results.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reducedMotion ? 0 : 0.12 + idx * 0.09,
                    duration: reducedMotion ? 0 : 0.44,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {/* Source URL / breadcrumb */}
                  <div className="flex items-center gap-3 mb-1.5">
                    {item.showFavicon && (
                      <div className="w-[28px] h-[28px] sm:w-[30px] sm:h-[30px] rounded-full bg-[#111113] border border-[#2c2c32] flex items-center justify-center shrink-0">
                        <span className="text-white font-semibold text-[15px] leading-none -mt-[1px]">
                          b
                        </span>
                      </div>
                    )}
                    <div className="min-w-0 leading-tight">
                      <div className="flex items-center gap-1 text-[12px] sm:text-[13px] truncate">
                        <span className="text-[#d4d4d8]">{item.urlMain}</span>
                        <span className="text-[#71717a]">{item.urlPath}</span>
                        {!item.siteLine && (
                          <MoreVertical className="w-3.5 h-3.5 text-[#52525b] ml-1 shrink-0" />
                        )}
                      </div>
                      {item.siteLine && (
                        <div className="flex items-center gap-1 text-[11px] sm:text-[11.5px] text-[#71717a] mt-0.5 truncate">
                          <span>{item.siteLine}</span>
                          <MoreVertical className="w-3 h-3 text-[#52525b] ml-0.5 shrink-0" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Title (primary styled as an underlined Google search link) */}
                  <h3
                    className={`leading-[1.28] tracking-[-0.015em] mb-1.5 transition-opacity duration-150 ${
                      item.isPrimary
                        ? 'text-[18.5px] sm:text-[21px] md:text-[23px] font-medium text-white'
                        : 'text-[16.5px] sm:text-[19px] md:text-[20px] font-normal text-[#e4e4e7]/80'
                    } ${item.isPrimary && isClicking ? 'opacity-75' : 'opacity-100'}`}
                  >
                    {item.isPrimary ? (
                      <span
                        ref={primaryLinkRef}
                        className={`inline underline underline-offset-[4px] decoration-[1.5px] transition-colors duration-150 ${
                          isHoveringLink
                            ? 'decoration-white'
                            : 'decoration-white/60'
                        }`}
                      >
                        {item.title}
                      </span>
                    ) : (
                      item.title
                    )}
                  </h3>

                  {/* Snippet */}
                  <p
                    className={`text-[13.5px] sm:text-[14px] md:text-[14.5px] leading-[1.6] line-clamp-3 ${
                      item.isPrimary ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                    }`}
                  >
                    {item.snippet}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom fade dissolving smoothly into the next section (#050505) */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />

      {/* Animated showreel cursor: glides onto primary link, swaps to pointing hand, clicks in 1.0s */}
      {cursorReady && (
        <motion.div
          aria-hidden="true"
          style={{ x: cursorX, y: cursorY }}
          initial={{ opacity: reducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.16, ease: 'easeOut' }}
          className="pointer-events-none select-none absolute left-0 top-0 z-20"
        >
          {/* Delicate click ripple right under fingertip */}
          {showRipple && !reducedMotion && (
            <motion.span
              initial={{ scale: 0.2, opacity: 0.65 }}
              animate={{ scale: 1.75, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-0 w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border border-white/70"
            />
          )}

          {/* Cursor shape with subtle click depression */}
          <motion.div
            animate={
              isClicking
                ? { scale: 0.85, y: 1 }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)] origin-top-left"
          >
            {isHoveringLink ? <HandCursorSvg /> : <ArrowCursorSvg />}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

/**
 * Scene 03 — Full-viewport split showcase: left editorial headline rises up
 * in opposite motion to the exiting search results, while the right pre-filled
 * contact form card slides smoothly upward from the bottom.
 */
const MessageShowcaseScene: React.FC<{
  language: Language;
  reducedMotion: boolean;
}> = ({ language, reducedMotion }) => {
  const copy = MESSAGE_SCENE_CONTENT[language];
  const [typedSuffix, setTypedSuffix] = useState(
    reducedMotion ? copy.descTyped : ''
  );
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setTypedSuffix(copy.descTyped);
      setIsTyping(false);
      return;
    }

    setTypedSuffix('');
    setIsTyping(false);

    let index = 0;
    let timer: number | null = null;

    const typeNext = () => {
      index += 1;
      const nextChar = copy.descTyped.charAt(index - 1);
      setTypedSuffix(copy.descTyped.slice(0, index));

      if (index >= copy.descTyped.length) {
        setIsTyping(false);
        timer = null;
        return;
      }

      const delay =
        nextChar === ' '
          ? 78 + Math.random() * 39
          : 38 + Math.random() * 37;
      timer = window.setTimeout(typeNext, delay);
    };

    // Start typing right as the form glides upward so it animates throughout the entrance
    timer = window.setTimeout(() => {
      setIsTyping(true);
      typeNext();
    }, 180);

    return () => {
      if (timer !== null) {
        window.clearTimeout(timer);
      }
    };
  }, [copy.descTyped, reducedMotion]);

  return (
    <motion.div
      key="scene-message"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 w-full h-full bg-transparent pt-[72px] sm:pt-[84px] pb-8 sm:pb-10 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 flex items-center justify-center pointer-events-none select-none overflow-hidden"
    >
      <div className="w-full max-w-[1640px] mx-auto flex flex-col lg:flex-row lg:items-start lg:justify-center gap-6 sm:gap-7 lg:gap-10 xl:gap-14">
        {/* Left side: Both giant identical headlines top-aligned flush with the form's top border */}
        <div className="shrink-0 text-center lg:text-left lg:-mt-[0.05em]">
          <motion.h2
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 76 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.78,
              delay: reducedMotion ? 0 : 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(2.1rem,8.4vw,4.6rem)] lg:text-[clamp(2.9rem,5.1vw,6.75rem)] font-bold tracking-[-0.035em] text-white leading-[0.98] whitespace-nowrap"
          >
            {copy.headline}
          </motion.h2>
          <motion.p
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 64 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.74,
              delay: reducedMotion ? 0 : 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(2.1rem,8.4vw,4.6rem)] lg:text-[clamp(2.9rem,5.1vw,6.75rem)] font-bold tracking-[-0.035em] text-white leading-[0.98] whitespace-nowrap mt-[0.5em]"
          >
            {copy.subtitle}
          </motion.p>
        </div>

        {/* Right side: Exact locked replica of InquiryForm narrowed by 35%, sliding up from bottom */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.88,
            delay: reducedMotion ? 0 : 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-full max-w-[460px] mx-auto lg:mx-0 shrink-0"
        >
          <div className="w-full bg-[#09090b] border border-[#262626] rounded-xl p-4 sm:p-6 md:p-7 shadow-2xl relative overflow-hidden">
            <div className="space-y-4 sm:space-y-5">
              {/* Field 1: Email */}
              <div className="space-y-1.5">
                <div className="block text-xs font-mono text-[#a1a1aa]">
                  {copy.emailLabel}
                </div>
                <div className="w-full px-3.5 sm:px-4 py-2.5 rounded-lg bg-[#0c0c0e] border border-[#262626] text-sm text-[#52525b]">
                  {copy.emailPlaceholder}
                </div>
              </div>

              {/* Field 2: Idea description with live-typed suffix */}
              <div className="space-y-1.5">
                <div className="block text-xs font-mono text-[#a1a1aa]">
                  {copy.descLabel}
                </div>
                <div className="w-full min-h-[164px] sm:min-h-[180px] p-3.5 sm:p-4 rounded-lg bg-[#0c0c0e] border border-[#38383e] text-[13.5px] sm:text-sm text-white leading-relaxed">
                  <span>{copy.descPrefix}</span>
                  <span>{typedSuffix}</span>
                  {!reducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={
                        isTyping
                          ? { opacity: 1 }
                          : { opacity: [1, 1, 0, 0] }
                      }
                      transition={
                        isTyping
                          ? { duration: 0.1 }
                          : {
                              duration: 1.05,
                              repeat: Infinity,
                              times: [0, 0.49, 0.5, 1],
                              ease: 'linear',
                            }
                      }
                      className="inline-block w-[1.5px] h-[1.12em] bg-white ml-[1px] align-[-0.16em]"
                    />
                  )}
                </div>
              </div>

              {/* Submit button (visual replica, locked) */}
              <div className="pt-1 sm:pt-2">
                <div className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 text-sm font-semibold text-black bg-white rounded-lg shadow-lg">
                  <span>{copy.submitBtn}</span>
                  <Send className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const HeroShowreel: React.FC<HeroShowreelProps> = ({
  language,
  onTypingComplete,
}) => {
  const targetPhrase = SEARCH_CONTENT[language].phrase;
  const [scene, setScene] = useState<SceneId>('search');
  const [query, setQuery] = useState('');
  const [isActivelyTyping, setIsActivelyTyping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const displayScrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const sceneTimerRef = useRef<number | null>(null);
  const onTypingCompleteRef = useRef(onTypingComplete);

  useEffect(() => {
    onTypingCompleteRef.current = onTypingComplete;
  }, [onTypingComplete]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (sceneTimerRef.current !== null) {
      window.clearTimeout(sceneTimerRef.current);
      sceneTimerRef.current = null;
    }

    if (prefersReduced) {
      setQuery(targetPhrase);
      setIsActivelyTyping(false);
      setScene('message');
      onTypingCompleteRef.current?.();
      return;
    }

    setScene('search');
    setQuery('');
    setIsActivelyTyping(false);

    let index = 0;

    const typeNext = () => {
      index += 1;
      const nextChar = targetPhrase.charAt(index - 1);
      setQuery(targetPhrase.slice(0, index));

      if (index >= targetPhrase.length) {
        setIsActivelyTyping(false);
        timerRef.current = null;
        onTypingCompleteRef.current?.();
        sceneTimerRef.current = window.setTimeout(() => {
          setScene('results');
          sceneTimerRef.current = null;
        }, 400);
        return;
      }

      const delay =
        nextChar === ' '
          ? 78 + Math.random() * 39
          : 38 + Math.random() * 37;
      timerRef.current = window.setTimeout(typeNext, delay);
    };

    timerRef.current = window.setTimeout(() => {
      setIsActivelyTyping(true);
      typeNext();
    }, 700);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (sceneTimerRef.current !== null) {
        window.clearTimeout(sceneTimerRef.current);
        sceneTimerRef.current = null;
      }
    };
  }, [targetPhrase]);

  useEffect(() => {
    if (displayScrollRef.current) {
      displayScrollRef.current.scrollLeft = displayScrollRef.current.scrollWidth;
    }
  }, [query]);

  return (
    /* Full-viewport showreel stage — all current and future scenes fill 100% width & height */
    <div
      className="relative w-full h-full bg-[#050505] overflow-hidden select-none pointer-events-none"
      aria-label={
        language === 'pl'
          ? 'Prezentacja wyszukiwania Batory Studios'
          : 'Batory Studios search preview'
      }
    >
      {/* Scene 01 — Search typing */}
      <AnimatePresence>
        {scene === 'search' && (
          <motion.div
            key="scene-search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full flex items-center justify-center px-4 sm:px-6"
          >
            <div className="w-full max-w-[584px] flex flex-col items-center -translate-y-10 sm:-translate-y-14 md:-translate-y-16">
              {/* Pure white Google wordmark */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mb-7 sm:mb-8"
              >
                <GoogleWordmark />
              </motion.div>

              {/* Rounded Google Search bar (locked showreel visual) */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className={`w-full h-[46px] sm:h-[48px] rounded-full border shadow-[0_2px_12px_rgba(0,0,0,0.45)] transition-colors duration-200 flex items-center gap-3 px-4 sm:px-5 ${
                  isActivelyTyping || query.length > 0
                    ? 'bg-[#16161a] border-[#52525b]'
                    : 'bg-[#111113] border-[#2c2c32]'
                }`}
              >
                <Search
                  className="w-[18px] h-[18px] text-[#71717a] shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />

                <div
                  ref={displayScrollRef}
                  className="flex-1 min-w-0 h-full flex items-center overflow-x-hidden whitespace-nowrap"
                >
                  <span className="inline-flex items-center text-white text-[15px] sm:text-base font-normal whitespace-pre">
                    <span>{query}</span>
                    {!reducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        animate={
                          isActivelyTyping
                            ? { opacity: 1 }
                            : { opacity: [1, 1, 0, 0] }
                        }
                        transition={
                          isActivelyTyping
                            ? { duration: 0.1 }
                            : {
                                duration: 1.05,
                                repeat: Infinity,
                                times: [0, 0.49, 0.5, 1],
                                ease: 'linear',
                              }
                        }
                        className="inline-block w-[1.5px] h-[1.18em] bg-white ml-[1px] shrink-0"
                      />
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:gap-3.5 shrink-0 text-[#a1a1aa]">
                  <span className="p-0.5">
                    <Mic className="w-[18px] h-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="p-0.5">
                    <Camera className="w-[18px] h-[18px]" strokeWidth={1.9} />
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 02 — Google search results + cursor (sinks downward simultaneously as Scene 03 enters) */}
      <AnimatePresence>
        {scene === 'results' && (
          <BrowserResultsScene
            language={language}
            reducedMotion={reducedMotion}
            onLinkClick={() => setScene('message')}
          />
        )}
      </AnimatePresence>

      {/* Scene 03 — Headline ('Jedna wiadomość' / 'Setki rozwiązań') & contact form sliding up */}
      <AnimatePresence>
        {scene === 'message' && (
          <MessageShowcaseScene
            language={language}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
