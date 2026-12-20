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
  Lock,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Square,
  Star,
} from 'lucide-react';
import { Language } from '../types';

interface HeroShowreelProps {
  language: Language;
  onTypingComplete?: () => void;
  onShowreelComplete?: () => void;
}

type SceneId = 'search' | 'results' | 'message' | 'devices';

interface SearchResultItem {
  id: string;
  siteName: string;
  urlMain: string;
  urlPath: string;
  title: string;
  snippet: string;
  snippetBold?: string[];
  isPrimary?: boolean;
}

const renderHighlightedSnippet = (snippet: string, boldTerms?: string[]) => {
  if (!boldTerms || boldTerms.length === 0) return snippet;
  const escaped = boldTerms
    .filter(Boolean)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return snippet;
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = snippet.split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-[#dadce0]">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
};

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
        siteName: 'Batory Studios',
        urlMain: 'https://batory.studios',
        urlPath: ' › tworzenie-stron',
        title: 'Batory Studios – Szybkie i estetyczne strony internetowe',
        snippet:
          'Projektujemy szybkie i estetyczne strony internetowe, które łączą minimalizm z wysoką wydajnością. Indywidualne realizacje dopasowane do Twojej marki i celów biznesowych.',
        snippetBold: ['szybkie i estetyczne strony internetowe'],
        isPrimary: true,
      },
      {
        id: 'portfolio',
        siteName: 'Batory Studios',
        urlMain: 'https://batory.studios',
        urlPath: ' › realizacje',
        title: 'Realizacje – Nowoczesne i szybkie strony WWW',
        snippet:
          'Zobacz wybrane projekty: responsywne strony internetowe, świetne wyniki PageSpeed Insights i dopracowana estetyka na komputerach oraz telefonach.',
        snippetBold: ['strony internetowe', 'estetyka'],
      },
      {
        id: 'blog',
        siteName: 'Batory Studios',
        urlMain: 'https://batory.studios',
        urlPath: ' › blog',
        title: 'Jak tworzyć szybkie i estetyczne strony internetowe?',
        snippet:
          'Praktyczne wskazówki dotyczące typografii, kontrastów oraz optymalizacji ładowania, dzięki którym strona przyciąga uwagę i działa błyskawicznie.',
        snippetBold: ['strona', 'optymalizacji ładowania'],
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
        siteName: 'Batory Studios',
        urlMain: 'https://batory.studios',
        urlPath: ' › web-development',
        title: 'Batory Studios – Fast and aesthetic websites',
        snippet:
          'We design fast and aesthetic websites that combine minimalist clarity with high performance. Custom web builds tailored to your brand and business goals.',
        snippetBold: ['fast and aesthetic websites'],
        isPrimary: true,
      },
      {
        id: 'portfolio',
        siteName: 'Batory Studios',
        urlMain: 'https://batory.studios',
        urlPath: ' › portfolio',
        title: 'Selected Work – Fast & Minimal Websites',
        snippet:
          'Explore selected web projects featuring responsive layouts, top PageSpeed Insights scores, and refined aesthetic craft across desktop and mobile.',
        snippetBold: ['web projects', 'aesthetic'],
      },
      {
        id: 'blog',
        siteName: 'Batory Studios',
        urlMain: 'https://batory.studios',
        urlPath: ' › blog',
        title: 'How to Build Fast and Aesthetic Websites',
        snippet:
          'Practical notes on typography, contrast, and load optimization so your website feels instant and leaves a lasting visual impression on every visitor.',
        snippetBold: ['website', 'load optimization'],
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
    width="14"
    height="21"
    viewBox="0 0 14 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[15.4px] h-[23.1px] block"
    style={{ transform: 'translate(-1.32px, -1.32px)' }}
  >
    <path
      d="M1.2 1.2V15.9L4.55 12.65L7.1 18.3L9.1 17.4L6.55 11.75H11.35L1.2 1.2Z"
      fill="#FFFFFF"
      stroke="#000000"
      strokeWidth="1.15"
      strokeLinejoin="miter"
      strokeMiterlimit="3"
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
    className="w-[19.8px] h-[24.2px] block"
    style={{ transform: 'translate(-7.48px, -1.43px)' }}
  >
    {/* Standard Windows white pointing hand with crisp black outline */}
    <path
      d="M5.4 2.5C5.4 1.65 6.02 1.1 6.8 1.1C7.58 1.1 8.2 1.65 8.2 2.5V8.4H9.35C10.05 8.4 10.62 8.82 10.75 9.38H11.82C12.52 9.38 13.08 9.8 13.2 10.35H14.08C14.88 10.35 15.5 10.95 15.5 11.8V15.05C15.5 16.55 14.95 17.75 14.15 18.65V20.2H6.4V18.85C5.45 17.95 4.45 16.65 3.65 15.3L1.78 12.15C1.32 11.38 1.6 10.38 2.38 9.98C3.12 9.6 3.98 9.85 4.45 10.52L5.4 11.95V2.5Z"
      fill="#FFFFFF"
      stroke="#000000"
      strokeWidth="1.15"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* Crisp black finger separation lines matching Windows aero_link */}
    <path
      d="M8.2 8.4V12.2M10.75 9.38V12.4M13.2 10.35V12.8"
      stroke="#000000"
      strokeWidth="1.05"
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

const GoogleFaviconG: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M21.35 11.1H12.18V13.83H18.69C18.36 17.64 15.19 19.27 12.19 19.27C8.36 19.27 5 16.25 5 12C5 7.9 8.2 4.73 12.2 4.73C15.29 4.73 17.1 6.7 17.1 6.7L19 4.72C19 4.72 16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12C2.03 17.05 6.16 22 12.25 22C17.6 22 21.5 18.33 21.5 12.91C21.5 11.76 21.35 11.1 21.35 11.1Z"
      fill="#e8eaed"
    />
  </svg>
);

const GoogleAppsGridIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
    <circle cx="4" cy="4" r="1.5" />
    <circle cx="10" cy="4" r="1.5" />
    <circle cx="16" cy="4" r="1.5" />
    <circle cx="4" cy="10" r="1.5" />
    <circle cx="10" cy="10" r="1.5" />
    <circle cx="16" cy="10" r="1.5" />
    <circle cx="4" cy="16" r="1.5" />
    <circle cx="10" cy="16" r="1.5" />
    <circle cx="16" cy="16" r="1.5" />
  </svg>
);

/**
 * Reusable authentic dark-theme Google Chrome window shell shared by Scene 01 & Scene 02.
 */
const ChromeWindowFrame: React.FC<{
  tabTitle: string;
  urlHost: string;
  urlPath?: string;
  canGoBack?: boolean;
  children: React.ReactNode;
}> = ({ tabTitle, urlHost, urlPath = '', canGoBack = false, children }) => (
  <div className="w-full h-full overflow-hidden bg-[#202124] flex flex-col">
    {/* Tab Strip */}
    <div className="h-[38px] sm:h-[42px] bg-[#18191c] px-2 sm:px-2.5 pt-1.5 sm:pt-2 flex items-end justify-between gap-2 shrink-0">
      <div className="flex items-end gap-1.5 min-w-0 flex-1">
        {/* Active rounded Chrome tab with subtle inverted bottom flares */}
        <div className="relative h-[32px] sm:h-[34px] max-w-[240px] sm:max-w-[270px] min-w-[140px] sm:min-w-[190px] bg-[#28292d] rounded-t-[10px] px-3 flex items-center gap-2 shrink">
          <svg
            viewBox="0 0 8 8"
            aria-hidden="true"
            className="pointer-events-none absolute -left-[8px] bottom-0 w-[8px] h-[8px] fill-[#28292d]"
          >
            <path d="M8 0v8H0c4.418 0 8-3.582 8-8z" />
          </svg>
          <svg
            viewBox="0 0 8 8"
            aria-hidden="true"
            className="pointer-events-none absolute -right-[8px] bottom-0 w-[8px] h-[8px] fill-[#28292d]"
          >
            <path d="M0 0v8h8C3.582 8 0 4.418 0 0z" />
          </svg>

          <GoogleFaviconG className="w-[13px] h-[13px] shrink-0 opacity-95" />
          <span className="flex-1 min-w-0 text-[11.5px] sm:text-[12px] text-[#e8eaed] font-normal truncate leading-none">
            {tabTitle}
          </span>
          <X className="w-3 h-3 text-[#9aa0a6] shrink-0" strokeWidth={2} />
        </div>

        {/* New tab button */}
        <div className="h-[28px] w-[28px] mb-[2px] rounded-full flex items-center justify-center text-[#9aa0a6] shrink-0">
          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
        </div>
      </div>

      {/* Desktop monochrome window controls */}
      <div className="hidden sm:flex items-center self-stretch -mt-1.5 -mr-1 text-[#9aa0a6] shrink-0">
        <span className="w-9 h-full flex items-center justify-center">
          <Minus className="w-3.5 h-3.5" strokeWidth={1.7} />
        </span>
        <span className="w-9 h-full flex items-center justify-center">
          <Square className="w-2.5 h-2.5" strokeWidth={1.8} />
        </span>
        <span className="w-9 h-full flex items-center justify-center">
          <X className="w-3.5 h-3.5" strokeWidth={1.7} />
        </span>
      </div>
    </div>

    {/* Navigation & Omnibox Toolbar */}
    <div className="h-[44px] sm:h-[46px] bg-[#28292d] border-b border-white/[0.06] px-2.5 sm:px-3 flex items-center gap-1.5 sm:gap-2 shrink-0">
      <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
          <ChevronLeft
            className={`w-4 h-4 ${canGoBack ? 'text-[#c4c7c5]' : 'text-[#5f6368]'}`}
            strokeWidth={2}
          />
        </span>
        <span className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center">
          <ChevronRight className="w-4 h-4 text-[#5f6368]" strokeWidth={2} />
        </span>
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center">
          <RotateCw className="w-3.5 h-3.5 text-[#c4c7c5]" strokeWidth={2} />
        </span>
      </div>

      {/* Omnibox / URL bar */}
      <div className="flex-1 min-w-0 h-[30px] sm:h-[32px] rounded-full bg-[#1b1c20] border border-white/[0.05] px-3 sm:px-3.5 flex items-center gap-2">
        <Lock className="w-3 h-3 text-[#9aa0a6] shrink-0" strokeWidth={2} />
        <div className="flex-1 min-w-0 text-[12px] sm:text-[13px] truncate whitespace-nowrap leading-none">
          <span className="text-[#e8eaed]">{urlHost}</span>
          {urlPath && <span className="text-[#9aa0a6]">{urlPath}</span>}
        </div>
        <Star className="hidden sm:block w-3.5 h-3.5 text-[#9aa0a6] shrink-0" strokeWidth={1.8} />
      </div>

      {/* Profile avatar & menu */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <span className="hidden sm:flex w-6 h-6 rounded-full bg-[#3c4043] border border-white/[0.1] items-center justify-center text-[11px] font-medium text-[#e8eaed]">
          b
        </span>
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#c4c7c5]">
          <MoreVertical className="w-4 h-4" strokeWidth={2} />
        </span>
      </div>
    </div>

    {/* Browser Viewport */}
    <div className="relative flex-1 min-h-0 w-full bg-[#202124] overflow-hidden flex flex-col">
      {children}
    </div>
  </div>
);

/**
 * Scene 02 — Dark-theme Google Chrome window displaying monochrome Google Search results.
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

    // Wait 1.1s (+0.6s reading time) before starting the 1.0s cursor travel + click sequence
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
    }, 1100);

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
      className="absolute inset-0 w-full h-full bg-transparent flex flex-col pointer-events-none select-none overflow-hidden"
    >
      <ChromeWindowFrame
        tabTitle={
          language === 'pl'
            ? `${content.phrase} - Szukaj w Google`
            : `${content.phrase} - Google Search`
        }
        urlHost="google.com"
        urlPath={`/search?q=${content.phrase.replace(/\s+/g, '+')}`}
        canGoBack
      >
      {/* Google Search Header */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="w-full pt-5 sm:pt-6 pb-3 sm:pb-[18px] px-4 sm:px-6 md:px-7 flex items-center justify-between gap-4 sm:gap-6 shrink-0"
      >
        <div className="flex items-center gap-4 sm:gap-6 md:gap-[44px] flex-1 min-w-0">
          <div className="w-[72px] sm:w-[92px] shrink-0 flex items-center">
            <GoogleWordmark className="w-full h-auto" />
          </div>

          <div className="flex-1 max-w-[692px] h-[44px] sm:h-[46px] rounded-full bg-[#303134] border border-white/[0.06] shadow-[0_2px_8px_rgba(0,0,0,0.28)] pl-5 pr-4 flex items-center gap-3 min-w-0">
            <span className="flex-1 min-w-0 text-[14.5px] sm:text-[16px] text-[#e8eaed] font-normal truncate whitespace-nowrap leading-none">
              {content.phrase}
            </span>
            <div className="flex items-center gap-3 shrink-0 text-[#9aa0a6]">
              <X className="hidden sm:block w-[17px] h-[17px] text-[#9aa0a6]" strokeWidth={1.9} />
              <span className="hidden sm:block w-px h-[22px] bg-[#5f6368]/60" />
              <Mic className="w-[18px] h-[18px] text-[#8ab4f8]" strokeWidth={1.9} />
              <Camera className="w-[18px] h-[18px] text-[#9aa0a6]" strokeWidth={1.9} />
              <Search className="hidden sm:block w-[18px] h-[18px] text-[#8ab4f8]" strokeWidth={2.2} />
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[#c4c7c5] shrink-0 pr-1">
          <GoogleAppsGridIcon className="w-[18px] h-[18px]" />
          <span className="w-8 h-8 rounded-full bg-[#3c4043] border border-white/[0.1] flex items-center justify-center text-[13px] font-medium text-[#e8eaed]">
            b
          </span>
        </div>
      </motion.div>

      {/* Filter Tabs Row (full-width hairline divider + subtle Google blue load sweep) */}
      <div className="relative w-full border-b border-[#3c4043] px-4 sm:px-6 md:px-7 shrink-0">
        <div className="md:pl-[136px] flex items-center gap-5 sm:gap-6 text-[13px] sm:text-[14px] text-[#9aa0a6] overflow-x-hidden whitespace-nowrap">
          <span className="flex items-center gap-1.5 text-[#8ab4f8] font-normal pb-3 border-b-[3px] border-[#8ab4f8] -mb-px shrink-0">
            <Search className="w-[15px] h-[15px]" strokeWidth={2.1} />
            <span>{content.filters.all}</span>
          </span>
          <span className="flex items-center gap-1.5 pb-3 shrink-0">
            <ImageIcon className="w-[15px] h-[15px]" strokeWidth={1.7} />
            <span>{content.filters.images}</span>
          </span>
          <span className="flex items-center gap-1.5 pb-3 shrink-0">
            <PlaySquare className="w-[15px] h-[15px]" strokeWidth={1.7} />
            <span>{content.filters.videos}</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5 pb-3 shrink-0">
            <Newspaper className="w-[15px] h-[15px]" strokeWidth={1.7} />
            <span>{content.filters.news}</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 pb-3 shrink-0">
            <MapPin className="w-[15px] h-[15px]" strokeWidth={1.7} />
            <span>{content.filters.maps}</span>
          </span>
          <span className="hidden lg:flex items-center gap-0.5 pb-3 shrink-0">
            <MoreVertical className="w-[15px] h-[15px]" strokeWidth={1.7} />
            <span>{content.filters.more}</span>
          </span>
          <span className="hidden md:inline-block pb-3 ml-2 shrink-0 text-[#9aa0a6]">
            {content.filters.tools}
          </span>
        </div>

        {/* Subtle loading line sweep along the tab divider */}
        {!reducedMotion && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0.85 }}
            animate={{ scaleX: 1, opacity: [0.85, 0.85, 0] }}
            transition={{ duration: 0.58, times: [0, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#8ab4f8]"
          />
        )}
      </div>

      {/* Search Results List */}
      <div className="flex-1 min-h-0 w-full px-4 sm:px-6 md:px-7 pt-3 sm:pt-[14px] pb-16 overflow-hidden">
        <div className="md:pl-[136px]">
          <div className="max-w-[652px]">
            {/* Result count */}
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.08, duration: 0.35 }}
              className="text-[12.5px] sm:text-[13.5px] text-[#9aa0a6] font-normal leading-[1.4] mb-5 sm:mb-[24px]"
            >
              {content.stats}
            </motion.p>

            {/* Results (authentic dark-mode Google Search proportions & colors) */}
            <div className="space-y-6 sm:space-y-[30px]">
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
                  {/* Site favicon + 2-line site name & breadcrumb URL */}
                  <div className="flex items-center gap-3 mb-[5px]">
                    <div className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] rounded-full bg-[#303134] border border-white/[0.12] flex items-center justify-center shrink-0">
                      <span className="text-[#e8eaed] font-semibold text-[13.5px] leading-none -mt-[1px]">
                        b
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] sm:text-[14px] text-[#dadce0] leading-[1.3] font-normal truncate">
                        {item.siteName}
                      </div>
                      <div className="flex items-center text-[11.5px] sm:text-[12px] leading-[1.35] truncate">
                        <span className="text-[#bdc1c6]">{item.urlMain}</span>
                        <span className="text-[#9aa0a6] whitespace-pre">{item.urlPath}</span>
                        <MoreVertical className="w-3.5 h-3.5 text-[#9aa0a6] ml-2 shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Result Title (#8ab4f8 Google Dark Mode link blue, 20px regular weight) */}
                  <h3
                    className={`text-[18.5px] sm:text-[20px] leading-[1.3] font-normal mb-[4px] transition-colors duration-150 ${
                      item.isPrimary && isHoveringLink
                        ? 'text-[#aecbfa]'
                        : 'text-[#8ab4f8]'
                    } ${item.isPrimary && isClicking ? 'opacity-75' : 'opacity-100'}`}
                  >
                    {item.isPrimary ? (
                      <span
                        ref={primaryLinkRef}
                        className={`inline underline-offset-[3px] decoration-[1.5px] transition-colors duration-150 ${
                          isHoveringLink
                            ? 'underline decoration-[#aecbfa]'
                            : 'no-underline'
                        }`}
                      >
                        {item.title}
                      </span>
                    ) : (
                      item.title
                    )}
                  </h3>

                  {/* Snippet (crisp 2-line Google description with bolded matched terms) */}
                  <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#bdc1c6] line-clamp-2">
                    {renderHighlightedSnippet(item.snippet, item.snippetBold)}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom fade dissolving smoothly into the Chrome viewport (#202124) */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 sm:h-28 bg-gradient-to-t from-[#202124] via-[#202124]/80 to-transparent" />
      </ChromeWindowFrame>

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
  onSubmitClick?: () => void;
}> = ({ language, reducedMotion, onSubmitClick }) => {
  const copy = MESSAGE_SCENE_CONTENT[language];
  const sceneRef = useRef<HTMLDivElement>(null);
  const submitBtnRef = useRef<HTMLDivElement>(null);
  const sceneMountTimeRef = useRef<number>(Date.now());
  const onSubmitClickRef = useRef(onSubmitClick);

  useEffect(() => {
    onSubmitClickRef.current = onSubmitClick;
  }, [onSubmitClick]);

  const [typedSuffix, setTypedSuffix] = useState(
    reducedMotion ? copy.descTyped : ''
  );
  const [isTyping, setIsTyping] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [cursorReady, setCursorReady] = useState(false);
  const [isHoveringBtn, setIsHoveringBtn] = useState(false);
  const [isClickingBtn, setIsClickingBtn] = useState(false);
  const [showRipple, setShowRipple] = useState(false);

  useEffect(() => {
    sceneMountTimeRef.current = Date.now();

    if (reducedMotion) {
      setTypedSuffix(copy.descTyped);
      setIsTyping(false);
      setCursorReady(false);
      setIsHoveringBtn(false);
      setIsClickingBtn(false);
      setShowRipple(false);
      return;
    }

    setTypedSuffix('');
    setIsTyping(false);
    setCursorReady(false);
    setIsHoveringBtn(false);
    setIsClickingBtn(false);
    setShowRipple(false);

    let index = 0;
    let typeTimer: number | null = null;
    let clickStartTimer: number | null = null;
    let hoverTimer: number | null = null;
    let pressTimer: number | null = null;
    let releaseTimer: number | null = null;
    let nextSceneTimer: number | null = null;
    let controlsX: ReturnType<typeof animate> | null = null;
    let controlsY: ReturnType<typeof animate> | null = null;

    const runButtonClick = () => {
      const sceneEl = sceneRef.current;
      const btnEl = submitBtnRef.current;
      if (!sceneEl || !btnEl) return;

      const sceneW = sceneEl.clientWidth;
      const sceneH = sceneEl.clientHeight;
      const offset = getOffsetWithin(btnEl, sceneEl);
      const btnLeft = offset.x;
      const btnTop = offset.y;
      const btnWidth = btnEl.offsetWidth;
      const btnHeight = btnEl.offsetHeight;

      const targetX = btnLeft + btnWidth * 0.54;
      const targetY = btnTop + btnHeight * 0.54;

      const travelDist = Math.max(84, Math.min(180, Math.min(sceneW, sceneH) * 0.22));
      const startX = Math.max(16, Math.min(sceneW - 24, targetX + travelDist * 0.62));
      const startY = Math.max(84, Math.min(sceneH - 28, targetY + travelDist * 0.78));

      cursorX.set(startX);
      cursorY.set(startY);
      setIsHoveringBtn(false);
      setIsClickingBtn(false);
      setShowRipple(false);
      setCursorReady(true);

      let enteredBtn = false;
      const checkHover = () => {
        if (enteredBtn) return;
        const cx = cursorX.get();
        const cy = cursorY.get();
        if (
          cx >= btnLeft &&
          cx <= btnLeft + btnWidth &&
          cy >= btnTop &&
          cy <= btnTop + btnHeight
        ) {
          enteredBtn = true;
          setIsHoveringBtn(true);
        }
      };

      controlsX = animate(cursorX, targetX, {
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: checkHover,
      });
      controlsY = animate(cursorY, targetY, {
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: checkHover,
      });

      hoverTimer = window.setTimeout(() => {
        enteredBtn = true;
        setIsHoveringBtn(true);
      }, 720);

      pressTimer = window.setTimeout(() => {
        setIsClickingBtn(true);
        setShowRipple(true);
      }, 780);

      releaseTimer = window.setTimeout(() => {
        setIsClickingBtn(false);
      }, 910);

      // Advance to Scene 04 right after the button click settles
      nextSceneTimer = window.setTimeout(() => {
        onSubmitClickRef.current?.();
      }, 1160);
    };

    const typeNext = () => {
      index += 1;
      const nextChar = copy.descTyped.charAt(index - 1);
      setTypedSuffix(copy.descTyped.slice(0, index));

      if (index >= copy.descTyped.length) {
        setIsTyping(false);
        typeTimer = null;

        // Wait until both typing, headline 2 entrance (~2.86s), and headline 1 sheen sweep (~3.0s) have settled, plus a short beat
        const elapsed = Date.now() - sceneMountTimeRef.current;
        const minReadyAt = 3110;
        const delay = Math.max(260, minReadyAt - elapsed);
        clickStartTimer = window.setTimeout(runButtonClick, delay);
        return;
      }

      const delay =
        nextChar === ' '
          ? 78 + Math.random() * 39
          : 38 + Math.random() * 37;
      typeTimer = window.setTimeout(typeNext, delay);
    };

    // Start typing right as the form glides upward so it animates throughout the entrance
    typeTimer = window.setTimeout(() => {
      setIsTyping(true);
      typeNext();
    }, 180);

    return () => {
      if (typeTimer !== null) window.clearTimeout(typeTimer);
      if (clickStartTimer !== null) window.clearTimeout(clickStartTimer);
      if (hoverTimer !== null) window.clearTimeout(hoverTimer);
      if (pressTimer !== null) window.clearTimeout(pressTimer);
      if (releaseTimer !== null) window.clearTimeout(releaseTimer);
      if (nextSceneTimer !== null) window.clearTimeout(nextSceneTimer);
      controlsX?.stop();
      controlsY?.stop();
    };
  }, [copy.descTyped, reducedMotion, cursorX, cursorY]);

  return (
    <motion.div
      ref={sceneRef}
      key="scene-message"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 w-full h-full bg-transparent pt-[72px] sm:pt-[84px] pb-8 sm:pb-10 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 flex items-center justify-center pointer-events-none select-none overflow-hidden"
    >
      <div className="w-full max-w-[1640px] mx-auto flex flex-col lg:flex-row lg:items-start lg:justify-center gap-10 sm:gap-14 lg:gap-[52px] min-[1180px]:gap-[120px] xl:gap-[168px]">
        {/* Left side: Both giant identical headlines top-aligned flush with the form's top border */}
        <div className="shrink-0 text-center lg:text-left lg:-mt-[0.05em]">
          <motion.h2
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 76 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.78,
              delay: reducedMotion ? 0 : 1.14,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(2.1rem,8.4vw,4.6rem)] lg:text-[clamp(2.65rem,4.9vw,6.75rem)] font-bold tracking-[-0.035em] text-white leading-[0.98] whitespace-nowrap"
          >
            <motion.span
              className={
                reducedMotion
                  ? 'inline-block text-white'
                  : 'inline-block bg-clip-text text-transparent py-[0.16em] -my-[0.16em]'
              }
              style={
                reducedMotion
                  ? undefined
                  : {
                      backgroundImage:
                        'linear-gradient(110deg, #ffffff 0%, #ffffff 39%, #9ca3af 46%, #ffffff 50%, #ffffff 53%, #9ca3af 57%, #ffffff 64%, #ffffff 100%)',
                      backgroundSize: '300% 100%',
                    }
              }
              initial={reducedMotion ? undefined : { backgroundPosition: '100% 0%' }}
              animate={reducedMotion ? undefined : { backgroundPosition: '0% 0%' }}
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 0.95,
                      delay: 2.05,
                      ease: [0.32, 0, 0.2, 1],
                    }
              }
            >
              {copy.headline}
            </motion.span>
          </motion.h2>
          <motion.p
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 64 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.74,
              delay: reducedMotion ? 0 : 2.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(2.1rem,8.4vw,4.6rem)] lg:text-[clamp(2.65rem,4.9vw,6.75rem)] font-bold tracking-[-0.035em] text-white leading-[0.98] whitespace-nowrap mt-[0.5em]"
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

              {/* Submit button (visual replica with animated cursor hover & click feedback) */}
              <div className="pt-1 sm:pt-2">
                <motion.div
                  ref={submitBtnRef}
                  animate={
                    isClickingBtn
                      ? { scale: 0.965, backgroundColor: '#d4d4d8' }
                      : isHoveringBtn
                        ? { scale: 1, backgroundColor: '#e4e4e7' }
                        : { scale: 1, backgroundColor: '#ffffff' }
                  }
                  transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 text-sm font-semibold text-black bg-white rounded-lg shadow-lg"
                >
                  <span>{copy.submitBtn}</span>
                  <Send className="w-4 h-4" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated showreel cursor: glides onto submit button at end of Scene 03 and clicks */}
      {cursorReady && !reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: cursorX, y: cursorY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="pointer-events-none select-none absolute left-0 top-0 z-20"
        >
          {/* Crisp dark ripple ring tailored for the white button surface */}
          {showRipple && (
            <motion.span
              initial={{ scale: 0.2, opacity: 0.6 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-0 w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border border-black/50"
            />
          )}

          <motion.div
            animate={
              isClickingBtn
                ? { scale: 0.85, y: 1 }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)] origin-top-left"
          >
            {isHoveringBtn ? <HandCursorSvg /> : <ArrowCursorSvg />}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

type DeviceShot =
  | 'monitor'
  | 'tablet'
  | 'laptop'
  | 'ultrawide'
  | 'compact'
  | 'phone';

const DEVICE_SCENE_CONTENT: Record<
  Language,
  {
    url: string;
    contactHeading: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
  }
> = {
  pl: {
    url: 'www.twoja-strona.pl',
    contactHeading: 'kontakt:',
    addressLabel: 'adres:',
    phoneLabel: 'telefon:',
    emailLabel: 'email:',
  },
  en: {
    url: 'www.your-website.com',
    contactHeading: 'contact:',
    addressLabel: 'address:',
    phoneLabel: 'phone:',
    emailLabel: 'email:',
  },
};

const PHONE_SCROLL_OFFSET = 4600;

/**
 * Scene 04 — Instant hard-cut montage of Monitor -> Tablet -> Laptop -> Ultrawide -> Compact -> Phone
 * around a single fixed, unmoving URL bar anchor ("www.twoja-strona.pl"),
 * ending with a phone scroll-down revealing the contact section.
 */
const DevicesShowcaseScene: React.FC<{
  language: Language;
  reducedMotion: boolean;
  onComplete?: () => void;
}> = ({ language, reducedMotion, onComplete }) => {
  const copy = DEVICE_SCENE_CONTENT[language];
  const [shot, setShot] = useState<DeviceShot>(
    reducedMotion ? 'phone' : 'monitor'
  );
  const [phoneScrolled, setPhoneScrolled] = useState(reducedMotion);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      setShot('phone');
      setPhoneScrolled(true);
      onCompleteRef.current?.();
      return;
    }

    setShot('monitor');
    setPhoneScrolled(false);

    const tTablet = window.setTimeout(() => setShot('tablet'), 507);
    const tLaptop = window.setTimeout(() => setShot('laptop'), 1001);
    const tUltrawide = window.setTimeout(() => setShot('ultrawide'), 1495);
    const tCompact = window.setTimeout(() => setShot('compact'), 1989);
    const tPhone = window.setTimeout(() => setShot('phone'), 2483);
    const tScroll = window.setTimeout(() => setPhoneScrolled(true), 2971);
    const tComplete = window.setTimeout(() => onCompleteRef.current?.(), 3421);

    return () => {
      window.clearTimeout(tTablet);
      window.clearTimeout(tLaptop);
      window.clearTimeout(tUltrawide);
      window.clearTimeout(tCompact);
      window.clearTimeout(tPhone);
      window.clearTimeout(tScroll);
      window.clearTimeout(tComplete);
    };
  }, [reducedMotion]);

  return (
    <motion.div
      key="scene-devices"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 w-full h-full bg-[#050505] pt-[70px] sm:pt-[80px] flex flex-col items-center overflow-hidden pointer-events-none select-none"
    >
      {/* Shared fixed URL anchor band — the link stays at these exact coordinates across every device */}
      <div className="relative w-full h-[64px] sm:h-[72px] mt-[clamp(124px,32vh,290px)] shrink-0 scale-[0.85] origin-center">
        {/* Persistent fixed Lock + URL layer — never unmounts, never moves, never resizes */}
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6">
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Lock
              className="w-[17px] h-[17px] sm:w-[21px] sm:h-[21px] md:w-[23px] md:h-[23px] text-[#9ca3af] shrink-0"
              strokeWidth={2.05}
            />
            <span className="text-[18px] sm:text-[22px] md:text-[25px] text-white font-medium tracking-tight whitespace-nowrap">
              {copy.url}
            </span>
          </div>
        </div>

        {/* 1. MONITOR — wide zoomed upper edge around the fixed link */}
        {shot === 'monitor' && (
          <div
            key="shot-monitor"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[calc(100%-12px)] sm:w-[calc(100%-36px)] max-w-[1460px] h-[70px] sm:h-[86px]"
          >
            {/* Top bezel + webcam pinhole + browser tab bar anchored strictly above address bar */}
            <div className="absolute inset-x-0 bottom-full rounded-t-[16px] sm:rounded-t-[20px] border-t-[2.5px] border-x-[2.5px] border-[#303038] bg-[#0b0b0e] pt-4 sm:pt-5 px-3 sm:px-5 shadow-[0_-14px_75px_rgba(0,0,0,0.92)]">
              <div className="pointer-events-none absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] rounded-full bg-[#24242b] ring-1 ring-white/15 mx-auto mb-3.5" />
              <div className="rounded-t-[9px] sm:rounded-t-[10px] bg-[#050507] border-t border-x border-white/[0.08] h-[40px] sm:h-[48px] px-3.5 sm:px-5 flex items-end gap-3 border-b border-white/[0.06]">
                <div className="h-[33px] sm:h-[39px] w-[172px] sm:w-[216px] px-4 rounded-t-[9px] bg-[#111114] border-t border-x border-white/[0.08] flex items-center gap-3 -mb-px">
                  <span className="w-3 h-3 rounded-full bg-[#3f3f46] shrink-0" />
                  <span className="h-2.5 w-24 sm:w-28 rounded-full bg-white/15" />
                </div>
                <Plus className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#52525b] mb-2.5" strokeWidth={1.8} />
              </div>
            </div>

            {/* Middle slice — full-width monitor address bar centered directly behind fixed URL */}
            <div className="h-full border-x-[2.5px] border-[#303038] bg-[#0b0b0e] px-3 sm:px-5">
              <div className="h-full bg-[#0d0d10] border-x border-b border-white/[0.06] px-3.5 sm:px-6 flex items-center gap-3.5 sm:gap-5">
                <div className="hidden sm:flex items-center gap-2.5 text-[#52525b] shrink-0">
                  <ChevronLeft className="w-6 h-6" strokeWidth={1.7} />
                  <ChevronRight className="w-6 h-6 opacity-40" strokeWidth={1.7} />
                  <RotateCw className="w-5 h-5 ml-1" strokeWidth={1.7} />
                </div>
                <div className="flex-1 h-[50px] sm:h-[60px] rounded-full bg-[#151519] border border-white/[0.1]" />
              </div>
            </div>

            {/* Light website extending cleanly down to the bottom edge of the showreel */}
            <div className="absolute inset-x-0 top-full border-x-[2.5px] border-[#303038] bg-[#0b0b0e] px-3 sm:px-5">
              <div className="h-[140vh] bg-[#fafafa] border-x border-black/[0.06] px-7 sm:px-14 pt-9 space-y-10">
                <div className="flex items-center justify-between">
                  <div className="w-36 sm:w-44 h-3.5 rounded-full bg-black/[0.2]" />
                  <div className="hidden sm:flex gap-7">
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                  </div>
                </div>
                <div className="space-y-4 max-w-[620px] pt-4">
                  <div className="w-4/5 h-8 sm:h-10 rounded-full bg-black/[0.12]" />
                  <div className="w-3/5 h-8 sm:h-10 rounded-full bg-black/[0.08]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                  <div className="h-44 sm:h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. TABLET — symmetric thicker rounded glass bezel zoomed close around the fixed link */}
        {shot === 'tablet' && (
          <div
            key="shot-tablet"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[calc(100%-12px)] sm:w-[calc(100%-36px)] max-w-[1500px] h-[76px] sm:h-[94px]"
          >
            {/* Top rounded glass bezel & front camera */}
            <div className="absolute inset-x-0 bottom-full rounded-t-[40px] sm:rounded-t-[52px] border-t-[3px] border-x-[3px] border-[#36363f] bg-[#0c0c0f] pt-6 sm:pt-8 px-4 sm:px-7 shadow-[0_-14px_75px_rgba(0,0,0,0.92)]">
              <div className="pointer-events-none absolute top-0 left-14 right-14 h-px bg-gradient-to-r from-transparent via-white/28 to-transparent" />
              <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
                <span className="w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] rounded-full bg-[#1f1f24]" />
                <span className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] rounded-full bg-[#24242b] ring-1 ring-white/15" />
                <span className="w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] rounded-full bg-transparent" />
              </div>
              <div className="rounded-t-[14px] sm:rounded-t-[18px] h-[10px] sm:h-[12px] bg-[#0e0e12] border-t border-x border-white/[0.08]" />
            </div>

            {/* Middle slice — full-width tablet address bar centered behind fixed URL */}
            <div className="h-full border-x-[3px] border-[#36363f] bg-[#0c0c0f] px-4 sm:px-7">
              <div className="h-full bg-[#0e0e12] border-x border-b border-white/[0.06] px-4 sm:px-6 flex items-center gap-3.5 sm:gap-5">
                <div className="hidden sm:flex items-center gap-2.5 text-[#71717a] shrink-0">
                  <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
                  <ChevronRight className="w-6 h-6 opacity-35" strokeWidth={1.8} />
                </div>
                <div className="flex-1 h-[54px] sm:h-[66px] rounded-[13px] sm:rounded-[16px] bg-[#17171c] border border-white/[0.1]" />
                <RotateCw className="hidden sm:block w-5 h-5 sm:w-6 sm:h-6 text-[#71717a] shrink-0" strokeWidth={1.8} />
              </div>
            </div>

            {/* Light website extending cleanly down to the bottom edge of the showreel */}
            <div className="absolute inset-x-0 top-full border-x-[3px] border-[#36363f] bg-[#0c0c0f] px-4 sm:px-7">
              <div className="h-[140vh] bg-[#fafafa] border-x border-black/[0.06] px-8 sm:px-14 pt-9 space-y-9">
                <div className="flex items-center justify-between">
                  <div className="w-36 sm:w-48 h-3.5 rounded-full bg-black/[0.2]" />
                  <div className="hidden sm:flex gap-6">
                    <div className="w-14 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-14 h-2.5 rounded-full bg-black/[0.12]" />
                  </div>
                </div>
                <div className="space-y-3.5 max-w-[540px] pt-3">
                  <div className="w-5/6 h-8 rounded-full bg-black/[0.12]" />
                  <div className="w-2/3 h-8 rounded-full bg-black/[0.08]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="h-44 sm:h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. LAPTOP — metallic lid & bold centered notch zoomed close around the fixed link */}
        {shot === 'laptop' && (
          <div
            key="shot-laptop"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[calc(100%-10px)] sm:w-[calc(100%-28px)] max-w-[1580px] h-[80px] sm:h-[100px]"
          >
            {/* Top metallic lid & centered camera notch */}
            <div className="absolute inset-x-0 bottom-full rounded-t-[28px] sm:rounded-t-[36px] border-t-[3px] border-x-[3px] border-[#3c3c46] bg-[#09090c] pt-3 sm:pt-4 px-3 sm:px-5 shadow-[0_-14px_75px_rgba(0,0,0,0.92)]">
              <div className="pointer-events-none absolute top-0 left-14 right-14 h-px bg-gradient-to-r from-transparent via-white/32 to-transparent" />
              <div className="rounded-t-[16px] sm:rounded-t-[20px] bg-[#060608] border-t border-x border-white/[0.08] flex justify-center">
                <div className="w-[138px] sm:w-[196px] h-[22px] sm:h-[30px] rounded-b-[14px] sm:rounded-b-[17px] bg-[#0d0d10] border-x border-b border-white/[0.06] flex items-center justify-center">
                  <span className="w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] rounded-full bg-[#24242b] ring-1 ring-white/15" />
                </div>
              </div>
            </div>

            {/* Middle slice — full-width laptop address bar centered behind fixed URL */}
            <div className="h-full border-x-[3px] border-[#3c3c46] bg-[#09090c] px-3 sm:px-5">
              <div className="h-full bg-[#0d0d11] border-x border-b border-white/[0.06] px-4 sm:px-7 flex items-center gap-3.5 sm:gap-5">
                <div className="hidden md:flex items-center gap-2.5 shrink-0">
                  <span className="w-4 h-4 rounded-full bg-[#27272a]" />
                  <span className="w-4 h-4 rounded-full bg-[#27272a]" />
                  <span className="w-4 h-4 rounded-full bg-[#27272a]" />
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[#52525b] shrink-0">
                  <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
                  <ChevronRight className="w-6 h-6 opacity-40" strokeWidth={1.8} />
                </div>
                <div className="flex-1 h-[56px] sm:h-[70px] rounded-[12px] sm:rounded-[15px] bg-[#16161b] border border-white/[0.1]" />
                <RotateCw className="hidden sm:block w-5 h-5 sm:w-6 sm:h-6 text-[#71717a] shrink-0" strokeWidth={1.8} />
              </div>
            </div>

            {/* Light website extending cleanly down to the bottom edge of the showreel */}
            <div className="absolute inset-x-0 top-full border-x-[3px] border-[#3c3c46] bg-[#09090c] px-3 sm:px-5">
              <div className="h-[140vh] bg-[#fafafa] border-x border-black/[0.06] px-8 sm:px-14 pt-9 space-y-10">
                <div className="flex items-center justify-between">
                  <div className="w-40 sm:w-48 h-3.5 rounded-full bg-black/[0.2]" />
                  <div className="hidden sm:flex gap-7">
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                  </div>
                </div>
                <div className="space-y-4 max-w-[660px] pt-3">
                  <div className="w-4/5 h-9 rounded-full bg-black/[0.12]" />
                  <div className="w-1/2 h-9 rounded-full bg-black/[0.08]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                  <div className="h-44 sm:h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. ULTRAWIDE STUDIO DISPLAY — noticeably wider & taller than laptop */}
        {shot === 'ultrawide' && (
          <div
            key="shot-ultrawide"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[114%] max-w-[1920px] h-[86px] sm:h-[108px]"
          >
            {/* Slim aluminum cinema bezel + dual-tab desktop bar anchored strictly above address bar */}
            <div className="absolute inset-x-0 bottom-full rounded-t-[10px] sm:rounded-t-[14px] border-t-[3px] border-x-[3px] border-[#454552] bg-[#0a0a0d] pt-3 sm:pt-4 px-3 sm:px-6 shadow-[0_-16px_80px_rgba(0,0,0,0.92)]">
              <div className="pointer-events-none absolute top-0 left-16 right-16 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              <div className="w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] rounded-full bg-[#24242b] ring-1 ring-white/20 mx-auto mb-2.5 sm:mb-3" />
              <div className="rounded-t-[8px] bg-[#050507] border-t border-x border-white/[0.08] h-[38px] sm:h-[46px] px-4 flex items-end gap-2 border-b border-white/[0.06]">
                <div className="h-[31px] sm:h-[37px] w-[160px] sm:w-[210px] px-4 rounded-t-[8px] bg-[#121216] border-t border-x border-white/[0.08] flex items-center gap-2.5 -mb-px">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#52525b] shrink-0" />
                  <span className="h-2.5 w-20 sm:w-28 rounded-full bg-white/18" />
                </div>
                <div className="hidden sm:flex h-[28px] w-[150px] px-3.5 items-center gap-2.5 opacity-45">
                  <span className="w-2 h-2 rounded-full bg-[#3f3f46] shrink-0" />
                  <span className="h-2 w-20 rounded-full bg-white/15" />
                </div>
                <Plus className="w-4 h-4 text-[#52525b] mb-2.5 ml-1" strokeWidth={1.8} />
              </div>
            </div>

            {/* Middle slice — expansive ultrawide address bar centered behind fixed URL */}
            <div className="h-full border-x-[3px] border-[#454552] bg-[#0a0a0d] px-3 sm:px-6">
              <div className="h-full bg-[#0e0e12] border-x border-b border-white/[0.07] px-4 sm:px-7 flex items-center gap-4 sm:gap-6">
                <div className="hidden sm:flex items-center gap-3 text-[#71717a] shrink-0">
                  <ChevronLeft className="w-6 h-6" strokeWidth={1.7} />
                  <ChevronRight className="w-6 h-6 opacity-40" strokeWidth={1.7} />
                  <RotateCw className="w-5 h-5 ml-1" strokeWidth={1.7} />
                </div>
                <div className="flex-1 h-[58px] sm:h-[74px] rounded-full bg-[#16161b] border border-white/[0.11]" />
                <div className="hidden md:flex items-center gap-2.5 shrink-0">
                  <span className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/[0.08]" />
                </div>
              </div>
            </div>

            {/* Light website extending cleanly down to the bottom edge of the showreel */}
            <div className="absolute inset-x-0 top-full border-x-[3px] border-[#454552] bg-[#0a0a0d] px-3 sm:px-6">
              <div className="h-[140vh] bg-[#fafafa] border-x border-black/[0.06] px-8 sm:px-20 pt-10 space-y-10">
                <div className="flex items-center justify-between">
                  <div className="w-40 sm:w-52 h-3.5 rounded-full bg-black/[0.2]" />
                  <div className="hidden sm:flex gap-8">
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-16 h-2.5 rounded-full bg-black/[0.12]" />
                  </div>
                </div>
                <div className="space-y-4 max-w-[740px] pt-3">
                  <div className="w-4/5 h-10 rounded-full bg-black/[0.12]" />
                  <div className="w-3/5 h-10 rounded-full bg-black/[0.08]" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
                  <div className="h-44 sm:h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="h-44 sm:h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="hidden sm:block h-56 rounded-2xl bg-[#f1f1f4] border border-black/[0.06]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. COMPACT MINI-TABLET — smaller than laptop/ultrawide, larger than phone */}
        {shot === 'compact' && (
          <div
            key="shot-compact"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[calc(100%-10px)] sm:w-[calc(100%-120px)] max-w-[600px] sm:max-w-[780px] md:max-w-[880px] h-[68px] sm:h-[82px]"
          >
            {/* Compact rounded frame & centered speaker/camera bar */}
            <div className="absolute inset-x-0 bottom-full rounded-t-[32px] sm:rounded-t-[40px] border-t-[2.5px] sm:border-t-[3px] border-x-[2.5px] sm:border-x-[3px] border-[#383842] bg-[#0b0b0e] pt-4 sm:pt-5 px-3.5 sm:px-5 shadow-[0_-14px_75px_rgba(0,0,0,0.92)]">
              <div className="pointer-events-none absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="flex items-center justify-center gap-2.5 mb-3.5 sm:mb-4">
                <span className="w-[34px] h-[4px] rounded-full bg-[#1f1f26] ring-1 ring-white/10" />
                <span className="w-[8px] h-[8px] rounded-full bg-[#24242b] ring-1 ring-white/15" />
              </div>
              <div className="rounded-t-[12px] h-[8px] sm:h-[10px] bg-[#0d0d11] border-t border-x border-white/[0.08]" />
            </div>

            {/* Middle slice — compact address bar centered directly behind fixed URL */}
            <div className="h-full border-x-[2.5px] sm:border-x-[3px] border-[#383842] bg-[#0b0b0e] px-3.5 sm:px-5">
              <div className="h-full bg-[#0d0d11] border-x border-b border-white/[0.06] px-3.5 sm:px-5 flex items-center gap-3">
                <ChevronLeft className="hidden sm:block w-5 h-5 text-[#71717a] shrink-0" strokeWidth={1.8} />
                <div className="flex-1 h-[48px] sm:h-[58px] rounded-[12px] sm:rounded-[14px] bg-[#16161c] border border-white/[0.1]" />
                <RotateCw className="hidden sm:block w-4.5 h-4.5 text-[#71717a] shrink-0" strokeWidth={1.8} />
              </div>
            </div>

            {/* Light website extending cleanly down to the bottom edge of the showreel */}
            <div className="absolute inset-x-0 top-full border-x-[2.5px] sm:border-x-[3px] border-[#383842] bg-[#0b0b0e] px-3.5 sm:px-5">
              <div className="h-[140vh] bg-[#fafafa] border-x border-black/[0.06] px-6 sm:px-10 pt-8 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="w-28 sm:w-36 h-3 rounded-full bg-black/[0.2]" />
                  <div className="flex gap-3">
                    <div className="w-10 h-2.5 rounded-full bg-black/[0.12]" />
                    <div className="w-10 h-2.5 rounded-full bg-black/[0.12]" />
                  </div>
                </div>
                <div className="space-y-3 max-w-[420px] pt-2">
                  <div className="w-4/5 h-7 rounded-full bg-black/[0.12]" />
                  <div className="w-3/5 h-7 rounded-full bg-black/[0.08]" />
                </div>
                <div className="grid grid-cols-2 gap-4 sm:gap-5 pt-1">
                  <div className="h-40 sm:h-48 rounded-xl bg-[#f1f1f4] border border-black/[0.06]" />
                  <div className="h-40 sm:h-48 rounded-xl bg-[#f1f1f4] border border-black/[0.06]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. PHONE — zoomed upper smartphone fragment around the fixed link with scroll-down contact reveal */}
        {shot === 'phone' && (
          <div
            key="shot-phone"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[calc(100%-16px)] max-w-[360px] sm:max-w-[440px] md:max-w-[490px] h-[64px] sm:h-[74px]"
          >
            {/* Top bezel + Dynamic Island + status bar */}
            <div className="absolute inset-x-0 bottom-full rounded-t-[46px] sm:rounded-t-[56px] border-t-[2.5px] sm:border-t-[3px] border-x-[2.5px] sm:border-x-[3px] border-[#3d3d46] bg-[#0b0b0e] pt-[12px] sm:pt-[14px] px-[10px] sm:px-[14px] shadow-[0_-16px_75px_rgba(0,0,0,0.92)]">
              <div className="pointer-events-none absolute top-0 left-14 right-14 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              <div className="rounded-t-[36px] sm:rounded-t-[44px] bg-[#0b0b0f] border-t border-x border-white/[0.08] overflow-hidden">
                <div className="relative h-[46px] sm:h-[52px] px-7 sm:px-9 flex items-center justify-between">
                  <span className="text-[12.5px] sm:text-[14px] font-semibold text-white/85 tabular-nums">
                    9:41
                  </span>
                  <div className="absolute left-1/2 -translate-x-1/2 top-[11px] sm:top-[12px] w-[88px] sm:w-[112px] h-[24px] sm:h-[28px] rounded-full bg-[#020203] border border-white/[0.07] flex items-center justify-end pr-2.5 sm:pr-3">
                    <span className="w-[6.5px] h-[6.5px] sm:w-[8px] sm:h-[8px] rounded-full bg-[#1a1a22] ring-1 ring-white/12" />
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="flex items-end gap-[2px] h-[10px] sm:h-[12px]">
                      <span className="w-[2px] sm:w-[2.5px] h-[3.5px] rounded-[0.5px] bg-white/75" />
                      <span className="w-[2px] sm:w-[2.5px] h-[5.5px] rounded-[0.5px] bg-white/75" />
                      <span className="w-[2px] sm:w-[2.5px] h-[8px] rounded-[0.5px] bg-white/75" />
                      <span className="w-[2px] sm:w-[2.5px] h-[10px] sm:h-[12px] rounded-[0.5px] bg-white/75" />
                    </div>
                    <div className="w-[18px] sm:w-[22px] h-[9.5px] sm:h-[11.5px] rounded-[2px] border border-white/60 p-[1.5px] flex items-center">
                      <span className="w-full h-full rounded-[1px] bg-white/80" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle slice — mobile browser address bar centered directly behind fixed URL */}
            <div className="relative h-full border-x-[2.5px] sm:border-x-[3px] border-[#3d3d46] bg-[#0b0b0e] px-[10px] sm:px-[14px]">
              {/* Side mute button hint */}
              <div className="pointer-events-none absolute -left-[5px] sm:-left-[6px] top-[22px] w-[3px] h-[26px] rounded-l-sm bg-[#34343c]" />

              <div className="h-full bg-[#0d0d11] border-x border-b border-white/[0.07] px-3 sm:px-5 flex items-center">
                <div className="w-full h-[46px] sm:h-[54px] rounded-[12px] sm:rounded-[14px] bg-[#17171d] border border-white/[0.1] px-3 sm:px-4 flex items-center justify-end">
                  <RotateCw className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#71717a] shrink-0" strokeWidth={1.85} />
                </div>
              </div>
            </div>

            {/* Bottom slice — scrollable phone viewport revealing contact details */}
            <div className="absolute inset-x-0 top-full border-x-[2.5px] sm:border-x-[3px] border-[#3d3d46] bg-[#0b0b0e] px-[10px] sm:px-[14px]">
              {/* Side volume & power button hints */}
              <div className="pointer-events-none absolute -left-[5px] sm:-left-[6px] top-[10px] w-[3px] h-[44px] rounded-l-sm bg-[#34343c]" />
              <div className="pointer-events-none absolute -right-[5px] sm:-right-[6px] top-[2px] w-[3px] h-[54px] rounded-r-sm bg-[#34343c]" />

              <div className="relative h-[140vh] overflow-hidden bg-[#fafafa] border-x border-black/[0.08]">
                <motion.div
                  initial={reducedMotion ? { y: -PHONE_SCROLL_OFFSET } : { y: 0 }}
                  animate={{ y: phoneScrolled ? -PHONE_SCROLL_OFFSET : 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    ease: 'linear',
                  }}
                  className="w-full"
                >
                  {/* Long multi-section minimalist light website scrolled rapidly past before reaching contact */}
                  <div
                    style={{ height: PHONE_SCROLL_OFFSET }}
                    className="px-5 sm:px-7 pt-6 pb-8 flex flex-col justify-between border-b border-black/[0.08]"
                  >
                    {/* Section 1: Header + Hero */}
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="w-20 h-2.5 rounded-full bg-black/[0.22]" />
                        <div className="flex gap-1.5">
                          <span className="w-5 h-[1.5px] bg-black/[0.35]" />
                          <span className="w-5 h-[1.5px] bg-black/[0.35]" />
                        </div>
                      </div>
                      <div className="space-y-2.5 pt-3">
                        <div className="w-4/5 h-4 rounded-full bg-black/[0.18]" />
                        <div className="w-3/5 h-4 rounded-full bg-black/[0.12]" />
                        <div className="w-2/3 h-2.5 rounded-full bg-black/[0.08] mt-1" />
                      </div>
                      <div className="w-full h-36 rounded-xl bg-[#f1f1f4] border border-black/[0.07]" />
                      <div className="w-28 h-8 rounded-full bg-black/[0.14]" />
                    </div>

                    {/* Repeated varied sections filling the 4600px scroll track for fast visual cadence */}
                    {[0, 1].map((blockIdx) => (
                      <React.Fragment key={blockIdx}>
                        {/* Highlight stats row */}
                        <div className="grid grid-cols-3 gap-2.5 pt-6 border-t border-black/[0.06]">
                          <div className="h-16 rounded-lg bg-[#f4f4f7] border border-black/[0.05]" />
                          <div className="h-16 rounded-lg bg-[#f4f4f7] border border-black/[0.05]" />
                          <div className="h-16 rounded-lg bg-[#f4f4f7] border border-black/[0.05]" />
                        </div>

                        {/* 2-column feature cards */}
                        <div className="space-y-3 pt-6 border-t border-black/[0.06]">
                          <div className="w-1/3 h-2.5 rounded-full bg-black/[0.16]" />
                          <div className="grid grid-cols-2 gap-3">
                            <div className="h-28 rounded-lg bg-[#f1f1f4] border border-black/[0.06]" />
                            <div className="h-28 rounded-lg bg-[#f1f1f4] border border-black/[0.06]" />
                          </div>
                          <div className="space-y-2 pt-1">
                            <div className="w-full h-2.5 rounded-full bg-black/[0.09]" />
                            <div className="w-5/6 h-2.5 rounded-full bg-black/[0.07]" />
                          </div>
                        </div>

                        {/* Editorial showcase banner */}
                        <div className="space-y-3.5 pt-6 border-t border-black/[0.06]">
                          <div className="w-2/5 h-2.5 rounded-full bg-black/[0.16]" />
                          <div className="w-full h-44 rounded-xl bg-[#e9e9ee] border border-black/[0.07]" />
                          <div className="space-y-2">
                            <div className="w-3/4 h-2.5 rounded-full bg-black/[0.1]" />
                            <div className="w-1/2 h-2.5 rounded-full bg-black/[0.07]" />
                          </div>
                        </div>

                        {/* Split media + text */}
                        <div className="grid grid-cols-5 gap-3 pt-6 border-t border-black/[0.06] items-center">
                          <div className="col-span-2 h-28 rounded-lg bg-[#ededf1] border border-black/[0.06]" />
                          <div className="col-span-3 space-y-2.5">
                            <div className="w-4/5 h-3 rounded-full bg-black/[0.16]" />
                            <div className="w-full h-2 rounded-full bg-black/[0.09]" />
                            <div className="w-5/6 h-2 rounded-full bg-black/[0.08]" />
                            <div className="w-2/3 h-2 rounded-full bg-black/[0.07]" />
                          </div>
                        </div>

                        {/* 2-column gallery cards */}
                        <div className="space-y-3 pt-6 border-t border-black/[0.06]">
                          <div className="w-1/2 h-2.5 rounded-full bg-black/[0.16]" />
                          <div className="grid grid-cols-2 gap-3">
                            <div className="h-36 rounded-xl bg-[#ececf1] border border-black/[0.07]" />
                            <div className="h-36 rounded-xl bg-[#f1f1f4] border border-black/[0.06]" />
                          </div>
                        </div>

                        {/* Full-width quote/callout band */}
                        <div className="rounded-xl bg-[#f2f2f6] border border-black/[0.06] p-5 space-y-2.5">
                          <div className="w-full h-3 rounded-full bg-black/[0.14]" />
                          <div className="w-4/5 h-3 rounded-full bg-black/[0.1]" />
                          <div className="w-1/3 h-2 rounded-full bg-black/[0.08] mt-2" />
                        </div>

                        {/* Stacked rows */}
                        <div className="space-y-2.5 pt-6 border-t border-black/[0.06]">
                          <div className="w-2/5 h-2.5 rounded-full bg-black/[0.16] mb-1" />
                          <div className="w-full h-12 rounded-lg bg-[#f4f4f7] border border-black/[0.05]" />
                          <div className="w-full h-12 rounded-lg bg-[#f4f4f7] border border-black/[0.05]" />
                          <div className="w-full h-12 rounded-lg bg-[#f4f4f7] border border-black/[0.05]" />
                        </div>
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Scrolled Contact Section — full phone viewport layout, unified font */}
                  <div className="min-h-[140vh] px-6 sm:px-9 pt-8 sm:pt-11 pb-24">
                    <div className="w-full flex flex-col">
                      <p className="text-[30px] sm:text-[36px] font-bold tracking-tight text-[#09090b] leading-none mb-5 sm:mb-7">
                        {copy.contactHeading}
                      </p>
                      <div className="w-full border-t border-black/[0.1] divide-y divide-black/[0.08]">
                        <div className="py-4 sm:py-5 flex flex-col gap-1">
                          <span className="text-[#71717a] text-[13px] sm:text-[14.5px] font-normal">
                            {copy.addressLabel}
                          </span>
                          <span className="text-[#09090b] text-[18px] sm:text-[21px] font-medium leading-snug">
                            Rzeszów
                          </span>
                        </div>
                        <div className="py-4 sm:py-5 flex flex-col gap-1">
                          <span className="text-[#71717a] text-[13px] sm:text-[14.5px] font-normal">
                            {copy.phoneLabel}
                          </span>
                          <span className="text-[#09090b] text-[18px] sm:text-[21px] font-medium tabular-nums leading-snug">
                            733 109 905
                          </span>
                        </div>
                        <div className="py-4 sm:py-5 flex flex-col gap-1">
                          <span className="text-[#71717a] text-[13px] sm:text-[14.5px] font-normal">
                            {copy.emailLabel}
                          </span>
                          <span className="text-[#09090b] text-[17px] sm:text-[20px] font-medium leading-snug whitespace-nowrap">
                            bartoszbator08@gmail.com
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Subtle scrollbar indicator gliding down inside phone screen */}
                {!reducedMotion && (
                  <motion.div
                    animate={{ y: phoneScrolled ? 280 : 10 }}
                    transition={{ duration: 0.4, ease: 'linear' }}
                    className="pointer-events-none absolute right-[6px] top-0 w-[3px] h-[52px] rounded-full bg-black/25"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const HeroShowreel: React.FC<HeroShowreelProps> = ({
  language,
  onTypingComplete,
  onShowreelComplete,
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
      setScene('devices');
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
          ? 65 + Math.random() * 33
          : 32 + Math.random() * 31;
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
      {/* Scene 01 — Search typing inside dark-theme Google Chrome window */}
      <AnimatePresence>
        {scene === 'search' && (
          <motion.div
            key="scene-search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full flex flex-col"
          >
            <ChromeWindowFrame tabTitle="Google" urlHost="google.com">
              {/* Top-right subtle Google homepage links */}
              <div className="w-full px-5 sm:px-6 pt-4 flex items-center justify-end gap-4 sm:gap-5 text-[12.5px] sm:text-[13px] text-[#e8eaed]/85 shrink-0">
                <span>Gmail</span>
                <span>{language === 'pl' ? 'Grafika' : 'Images'}</span>
                <GoogleAppsGridIcon className="w-[17px] h-[17px] text-[#c4c7c5]" />
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#3c4043] border border-white/[0.1] flex items-center justify-center text-[12.5px] font-medium text-[#e8eaed]">
                  b
                </span>
              </div>

              {/* Centered Google search homepage content */}
              <div className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-6">
                <div className="w-full max-w-[584px] flex flex-col items-center -translate-y-8 sm:-translate-y-12 md:-translate-y-14">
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
                    className={`w-full h-[46px] sm:h-[48px] rounded-full border shadow-[0_2px_12px_rgba(0,0,0,0.28)] transition-colors duration-200 flex items-center gap-3 px-4 sm:px-5 ${
                      isActivelyTyping || query.length > 0
                        ? 'bg-[#303134] border-white/[0.2]'
                        : 'bg-[#202124] border-[#5f6368]/70'
                    }`}
                  >
                    <Search
                      className="w-[18px] h-[18px] text-[#9aa0a6] shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />

                    <div
                      ref={displayScrollRef}
                      className="flex-1 min-w-0 h-full flex items-center overflow-x-hidden whitespace-nowrap"
                    >
                      <span className="inline-flex items-center text-[#e8eaed] text-[15px] sm:text-base font-normal whitespace-pre">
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

                    <div className="flex items-center gap-3 sm:gap-3.5 shrink-0 text-[#9aa0a6]">
                      <span className="p-0.5">
                        <Mic className="w-[18px] h-[18px]" strokeWidth={1.9} />
                      </span>
                      <span className="p-0.5">
                        <Camera className="w-[18px] h-[18px]" strokeWidth={1.9} />
                      </span>
                    </div>
                  </motion.div>

                  {/* Classic understated dark-mode Google buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 sm:mt-7 flex items-center gap-3"
                  >
                    <span className="h-[34px] sm:h-[36px] px-4 rounded-[4px] bg-[#303134] border border-transparent text-[13px] sm:text-[13.5px] text-[#e8eaed]/90 flex items-center whitespace-nowrap">
                      {language === 'pl' ? 'Szukaj w Google' : 'Google Search'}
                    </span>
                    <span className="h-[34px] sm:h-[36px] px-4 rounded-[4px] bg-[#303134] border border-transparent text-[13px] sm:text-[13.5px] text-[#e8eaed]/90 flex items-center whitespace-nowrap">
                      {language === 'pl' ? 'Szczęśliwy traf' : "I'm Feeling Lucky"}
                    </span>
                  </motion.div>
                </div>
              </div>
            </ChromeWindowFrame>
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
            onSubmitClick={() => setScene('devices')}
          />
        )}
      </AnimatePresence>

      {/* Scene 04 — Rapid device montage (monitor -> tablet -> laptop -> phone + scroll contact) */}
      <AnimatePresence>
        {scene === 'devices' && (
          <DevicesShowcaseScene
            language={language}
            reducedMotion={reducedMotion}
            onComplete={onShowreelComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
