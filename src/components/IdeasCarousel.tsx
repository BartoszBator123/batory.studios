import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  MotionValue,
} from 'motion/react';
import {
  ArrowDownRight,
  CheckCircle,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface IdeasCarouselProps {
  language: Language;
}

interface IdeaItem {
  id: string;
  quote: string;
  tag: string;
  details: string;
}

const wrapOffset = (raw: number, length: number) => {
  const half = length / 2;
  return ((((raw + half) % length) + length) % length) - half;
};

interface DeckCardProps {
  idea: IdeaItem;
  index: number;
  length: number;
  position: MotionValue<number>;
  isDesktop: boolean;
  cardWidth: number;
  isFrontActive: boolean;
  isCopied: boolean;
  useIdeaLabel: string;
  addedLabel: string;
  onSelectSide: (delta: number) => void;
  onUseIdea: (quote: string, id: string) => void;
  didDragRef: React.MutableRefObject<boolean>;
}

const DeckCard: React.FC<DeckCardProps> = ({
  idea,
  index,
  length,
  position,
  isDesktop,
  cardWidth,
  isFrontActive,
  isCopied,
  useIdeaLabel,
  addedLabel,
  onSelectSide,
  onUseIdea,
  didDragRef,
}) => {
  const sidePx = Math.round(cardWidth * (isDesktop ? 0.44 : 0.28));
  const outerPx = Math.round(cardWidth * (isDesktop ? 0.76 : 0.46));
  const farPx = Math.round(cardWidth * (isDesktop ? 0.92 : 0.56));

  // Ciągła pozycja kafelka względem środka stosu (płynne zawijanie pętli)
  const rel = useTransform(position, (pos) => wrapOffset(index - pos, length));

  const x = useTransform(
    rel,
    [-3, -2, -1, 0, 1, 2, 3],
    [-farPx, -outerPx, -sidePx, 0, sidePx, outerPx, farPx]
  );

  const scale = useTransform(
    rel,
    [-3, -2, -1, 0, 1, 2, 3],
    [0.72, 0.8, 0.9, 1, 0.9, 0.8, 0.72]
  );

  const opacity = useTransform(
    rel,
    isDesktop ? [-2.6, -2, -1, 0, 1, 2, 2.6] : [-1.65, -1, 0, 1, 1.65],
    isDesktop ? [0, 0.45, 0.82, 1, 0.82, 0.45, 0] : [0, 0.82, 1, 0.82, 0]
  );

  const dimOpacity = useTransform(
    rel,
    [-2, -1, 0, 1, 2],
    [0.55, 0.25, 0, 0.25, 0.55]
  );

  const zIndex = useTransform(rel, (w) => {
    const abs = Math.abs(w);
    if (abs < 0.5) return 30;
    if (abs < 1.5) return 20;
    if (abs < 2.5) return 10;
    return 0;
  });

  const handleCardClick = () => {
    if (didDragRef.current) return;
    const w = wrapOffset(index - position.get(), length);
    if (Math.abs(w) >= 0.5 && Math.abs(w) < 1.5) {
      onSelectSide(w < 0 ? -1 : 1);
    }
  };

  return (
    <motion.div
      style={{ x, scale, opacity, zIndex }}
      onClick={handleCardClick}
      className={`absolute inset-0 will-change-transform rounded-xl p-5 sm:p-8 md:p-9 flex flex-col justify-between select-none overflow-hidden transition-[border-color,box-shadow] duration-300 ${
        isFrontActive
          ? 'bg-gradient-to-b from-[#131317] via-[#0a0a0d] to-[#08080a] border border-[#3a3a42] shadow-[0_28px_80px_-15px_rgba(0,0,0,0.95)] cursor-grab active:cursor-grabbing hover:border-[#52525b] before:content-[""] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent'
          : 'bg-[#08080a] border border-[#2a2a30] shadow-xl cursor-pointer hover:border-[#3f3f46]'
      }`}
    >
      {/* Płynne przyciemnienie kafelków w głębi stosu */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: dimOpacity }}
        className="absolute inset-0 bg-black pointer-events-none z-10"
      />

      {/* Główna treść pomysłu z edytorską hierarchią */}
      <div className="flex flex-col flex-1 justify-start pt-0 sm:pt-2 relative z-0">
        <span
          aria-hidden="true"
          className="block text-2xl sm:text-4xl font-bold leading-none text-white/20 mb-1 sm:mb-2 select-none"
        >
          &ldquo;
        </span>

        <p className="text-[15px] sm:text-[23px] md:text-[26px] font-semibold tracking-tight text-white leading-[1.24] text-balance first-letter:uppercase">
          {idea.quote}
        </p>

        <div
          aria-hidden="true"
          className="w-8 sm:w-10 h-px bg-white/20 my-3.5 sm:my-5"
        />

        <p className="text-[12px] sm:text-[14.5px] md:text-[15px] text-[#a1a1aa] leading-[1.52] sm:leading-[1.6] line-clamp-3 sm:line-clamp-none">
          {idea.details}
        </p>
      </div>

      {/* Dolny przycisk akcji dopasowany do estetyki formularza */}
      <div className="pt-3 sm:pt-5 relative z-0">
        <motion.button
          type="button"
          tabIndex={isFrontActive ? 0 : -1}
          disabled={!isFrontActive}
          onPointerDown={(e) => e.stopPropagation()}
          whileHover={isFrontActive ? { scale: 1.015 } : undefined}
          whileTap={isFrontActive ? { scale: 0.98 } : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (!didDragRef.current && isFrontActive) {
              onUseIdea(idea.quote, idea.id);
            }
          }}
          className={`w-full inline-flex items-center justify-between gap-2 px-3.5 sm:px-5 py-2.5 sm:py-3.5 rounded-lg text-[12px] sm:text-[13.5px] font-semibold transition-colors duration-200 group/btn ${
            isFrontActive
              ? 'bg-white text-black hover:bg-[#e4e4e7] cursor-pointer shadow-sm'
              : 'bg-[#16161a] text-[#52525b] border border-[#222227]'
          }`}
        >
          {isCopied ? (
            <motion.span
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1.5 mx-auto"
            >
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{addedLabel}</span>
            </motion.span>
          ) : (
            <>
              <span className="truncate">{useIdeaLabel}</span>
              <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export const IdeasCarousel: React.FC<IdeasCarouselProps> = ({ language }) => {
  const t = TRANSLATIONS[language].about;

  // Lista pomysłów: pierwszy kafelek to 'potrzebuję minimalistycznej strony portfolio'
  // Pozostałe są losowane, zachowując świeżą kolejność
  const [ideas, setIdeas] = useState<IdeaItem[]>(() => {
    const list = [...t.ideas];
    const firstIdea = list[0];
    const remaining = list.slice(1);
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    return [firstIdea, ...remaining];
  });

  const [activeSlot, setActiveSlot] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const [cardWidth, setCardWidth] = useState(() =>
    typeof window !== 'undefined'
      ? window.innerWidth >= 768
        ? 390
        : window.innerWidth >= 640
          ? 350
          : 235
      : 390
  );

  const deckRef = useRef<HTMLDivElement | null>(null);
  const position = useMotionValue(0);
  const animControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const targetIndexRef = useRef(0);

  // Stan gestu przeciągania
  const pointerDownRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startPosRef = useRef(0);
  const didDragRef = useRef(false);
  const samplesRef = useRef<{ t: number; x: number }[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const handleChange = () => setIsDesktop(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setCardWidth(el.clientWidth);
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Synchronizacja przy zmianie języka
  useEffect(() => {
    const list = [...t.ideas];
    const firstIdea = list[0];
    const remaining = list.slice(1);
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    animControlsRef.current?.stop();
    setIdeas([firstIdea, ...remaining]);
    targetIndexRef.current = 0;
    position.set(0);
    setActiveSlot(0);
  }, [language, t.ideas, position]);

  // Aktualizacja aktywnego indeksu w trakcie płynnego ruchu (bez przeskoku animacji)
  useEffect(() => {
    const unsubscribe = position.on('change', (val) => {
      const normalized =
        ((Math.round(val) % ideas.length) + ideas.length) % ideas.length;
      setActiveSlot((prev) => (prev === normalized ? prev : normalized));
    });
    return () => unsubscribe();
  }, [position, ideas.length]);

  const springTo = useCallback(
    (nextTarget: number, initialVelocity = 0) => {
      animControlsRef.current?.stop();
      targetIndexRef.current = nextTarget;
      animControlsRef.current = animate(position, nextTarget, {
        type: 'spring',
        stiffness: 260,
        damping: 29,
        mass: 0.85,
        velocity: initialVelocity,
      });
    },
    [position]
  );

  const handleStep = useCallback(
    (delta: number) => {
      springTo(targetIndexRef.current + delta);
    },
    [springTo]
  );

  const stepPx = Math.max(90, cardWidth * (isDesktop ? 0.56 : 0.52));

  const capturedRef = useRef(false);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button')) return;
    animControlsRef.current?.stop();
    pointerDownRef.current = true;
    pointerIdRef.current = e.pointerId;
    capturedRef.current = false;
    didDragRef.current = false;
    startXRef.current = e.clientX;
    startPosRef.current = position.get();
    samplesRef.current = [{ t: performance.now(), x: e.clientX }];
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current || e.pointerId !== pointerIdRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
      if (!capturedRef.current) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
          capturedRef.current = true;
        } catch {
          // ignore if capture is unavailable
        }
      }
    }

    const now = performance.now();
    samplesRef.current.push({ t: now, x: e.clientX });
    if (samplesRef.current.length > 5) {
      samplesRef.current.shift();
    }

    // Pociągnięcie w lewo (dx < 0) zwiększa pozycję → wysuwa kafelek z prawej
    // Pociągnięcie w prawo (dx > 0) zmniejsza pozycję → wysuwa kafelek z lewej
    position.set(startPosRef.current - dx / stepPx);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current || e.pointerId !== pointerIdRef.current) return;
    pointerDownRef.current = false;
    pointerIdRef.current = null;

    if (capturedRef.current) {
      capturedRef.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // pointer already released
      }
    }

    if (!didDragRef.current) {
      // Jeśli kliknięto bez przeciągnięcia, wróć płynnie do najbliższego slotu
      const nearest = Math.round(position.get());
      if (Math.abs(position.get() - nearest) > 0.005) {
        springTo(nearest);
      }
      return;
    }

    // Oblicz prędkość gestu z ostatnich próbek (w slotach na sekundę)
    const samples = samplesRef.current;
    let velSlots = 0;
    if (samples.length >= 2) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt > 0.005) {
        velSlots = -((last.x - first.x) / dt) / stepPx;
      }
    }

    const currentPos = position.get();
    const deltaFromStart = currentPos - startPosRef.current;
    const baseIndex = Math.round(startPosRef.current);

    let nextTarget = Math.round(currentPos);
    if (Math.abs(velSlots) > 0.9) {
      nextTarget = baseIndex + (velSlots > 0 ? 1 : -1);
    } else if (deltaFromStart > 0.22) {
      nextTarget = baseIndex + 1;
    } else if (deltaFromStart < -0.22) {
      nextTarget = baseIndex - 1;
    }

    springTo(nextTarget, velSlots);

    // Wyczyść flagę przeciągnięcia po bieżącej kolejce kliknięcia
    requestAnimationFrame(() => {
      didDragRef.current = false;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  const handleUseIdea = (quoteText: string, ideaId: string) => {
    setCopiedId(ideaId);
    setTimeout(() => setCopiedId(null), 2000);

    const customEvent = new CustomEvent('select-website-idea', {
      detail: quoteText,
    });
    window.dispatchEvent(customEvent);

    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const addedLabel = language === 'pl' ? 'Dodano do wiadomości!' : 'Added to message!';

  return (
    <section className="py-12 sm:py-20 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-label={t.ideasLabel}
          className="relative flex flex-col items-center justify-center w-full focus:outline-none py-4 sm:py-6"
        >
          {/* Symetryczny stos wyprostowanych kafelków 3:4 z ciągłą fizyką przesuwania */}
          <div
            ref={deckRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{ touchAction: 'pan-y' }}
            className="relative w-full max-w-[235px] sm:max-w-[350px] md:max-w-[390px] aspect-[3/4] select-none"
          >
            {ideas.map((idea, index) => (
              <DeckCard
                key={idea.id}
                idea={idea}
                index={index}
                length={ideas.length}
                position={position}
                isDesktop={isDesktop}
                cardWidth={cardWidth}
                isFrontActive={activeSlot === index}
                isCopied={copiedId === idea.id}
                useIdeaLabel={t.useIdea}
                addedLabel={addedLabel}
                onSelectSide={handleStep}
                onUseIdea={handleUseIdea}
                didDragRef={didDragRef}
              />
            ))}
          </div>

          <p className="mt-14 sm:mt-16 text-center text-xs sm:text-[13px] font-mono font-medium text-[#8e8e98] select-none tracking-wide">
            {language === 'pl' ? '← przesuń →' : '← swipe →'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
