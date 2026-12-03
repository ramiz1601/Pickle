import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { BRAND_IMAGES, GARDEN_INGREDIENTS, PageRoute } from '../data/brandData';
import { PickleJar } from './PickleJar';
import { ArtisanHand } from './ArtisanHand';
import { TraditionalKitchenBackdrop } from './TraditionalKitchenBackdrop';

interface HomeScenesProps {
  activeScene: number;
  onSceneChange: (scene: number) => void;
  onNavigate: (page: PageRoute) => void;
}

const TOTAL_SCENES = 4;
const TRANSITION_LOCK_MS = 950;

const SCENE_LABELS = [
  'Chitral Origins',
  'From Our Garden',
  'Homemade With Love',
  'Discover New Noghor',
];

type ViewportClass = 'mobile' | 'tablet' | 'desktop';

function getViewportClass(): ViewportClass {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 640) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

export const HomeScenes: React.FC<HomeScenesProps> = ({
  activeScene,
  onSceneChange,
  onNavigate,
}) => {
  const [viewport, setViewport] = useState<ViewportClass>(getViewportClass);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const isLockedRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const activeSceneRef = useRef(activeScene);

  useEffect(() => {
    activeSceneRef.current = activeScene;
  }, [activeScene]);

  useEffect(() => {
    const handleResize = () => {
      setViewport(getViewportClass());
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      if (wheelResetTimerRef.current) window.clearTimeout(wheelResetTimerRef.current);
    };
  }, []);

  const goToScene = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SCENES - 1, nextIndex));
      if (clamped === activeSceneRef.current || isLockedRef.current) return;

      isLockedRef.current = true;
      wheelAccumRef.current = 0;

      requestAnimationFrame(() => {
        onSceneChange(clamped);
      });

      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(
        () => {
          isLockedRef.current = false;
          wheelAccumRef.current = 0;
        },
        prefersReducedMotion ? 120 : TRANSITION_LOCK_MS
      );
    },
    [onSceneChange, prefersReducedMotion]
  );

  // One wheel gesture = one scene
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isLockedRef.current) return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0;
      if (delta === 0) return;

      wheelAccumRef.current += delta;

      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);

      const threshold = 36;
      if (wheelAccumRef.current >= threshold) {
        goToScene(activeSceneRef.current + 1);
      } else if (wheelAccumRef.current <= -threshold) {
        goToScene(activeSceneRef.current - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [goToScene]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToScene(activeSceneRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToScene(activeSceneRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToScene(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToScene(TOTAL_SCENES - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToScene]);

  // Touch swipe navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || touchStartXRef.current === null) return;
    const endY = e.changedTouches[0].clientY;
    const endX = e.changedTouches[0].clientX;
    const diffY = touchStartYRef.current - endY;
    const diffX = touchStartXRef.current - endX;

    touchStartYRef.current = null;
    touchStartXRef.current = null;

    if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) >= 42) {
      if (diffY > 0) {
        goToScene(activeSceneRef.current + 1);
      } else {
        goToScene(activeSceneRef.current - 1);
      }
    }
  };

  /**
   * Persistent Garlic Pickle Jar Choreography (Layer z-10 — cleanly behind text & ingredients at z-20):
   * - Scene 0: Centered behind NEW NOGHOR wordmark with ideal visual balance
   * - Scene 1: Nested in the lower center beneath the 5-circle ingredient arch
   * - Scene 2: Cradled directly in the real female hand entering from the left
   * - Scene 3: Settled onto the carved walnut wooden pedestal
   */
  const getJarTransform = (): string => {
    if (viewport === 'mobile') {
      switch (activeScene) {
        case 0:
          return 'translate3d(-50%, calc(-50% + 1vh), 0) scale(0.8)';
        case 1:
          return 'translate3d(-50%, calc(-50% + 24vh), 0) scale(0.68)';
        case 2:
          return 'translate3d(-50%, calc(-50% - 17vh), 0) scale(0.64)';
        case 3:
        default:
          return 'translate3d(-50%, calc(-50% + 17vh), 0) scale(0.74)';
      }
    }

    if (viewport === 'tablet') {
      switch (activeScene) {
        case 0:
          return 'translate3d(-50%, calc(-50% + 1vh), 0) scale(0.9)';
        case 1:
          return 'translate3d(-50%, calc(-50% + 22vh), 0) scale(0.9)';
        case 2:
          return 'translate3d(calc(-50% - 18vw), calc(-50% + 1vh), 0) scale(0.84)';
        case 3:
        default:
          return 'translate3d(-50%, calc(-50% + 18vh), 0) scale(0.9)';
      }
    }

    // Desktop (1024px+)
    switch (activeScene) {
      case 0:
        return 'translate3d(-50%, calc(-50% + 1.5vh), 0) scale(0.96)';
      case 1:
        return 'translate3d(-50%, calc(-50% + 22vh), 0) scale(0.98)';
      case 2:
        return 'translate3d(calc(-50% - 18vw), calc(-50% + 0.5vh), 0) scale(0.92)';
      case 3:
      default:
        return 'translate3d(-50%, calc(-50% + 18vh), 0) scale(0.95)';
    }
  };

  /**
   * Real Female Hand Cutout Position (16:9 image, cupped palm center at ~64% X, ~52% Y):
   * Mathematically locks the cupped palm right beneath the Garlic Pickle jar's base
   * while the embroidered sleeve extends seamlessly from the left screen edge.
   */
  const getHandTransform = (): string => {
    const isVisible = activeScene === 2;
    if (viewport === 'mobile') {
      return isVisible
        ? 'translate3d(-64%, calc(-50% - 17vh + 82px), 0)'
        : 'translate3d(-160%, calc(-50% - 17vh + 82px), 0)';
    }
    if (viewport === 'tablet') {
      return isVisible
        ? 'translate3d(calc(-18vw - 64%), calc(-50% + 1vh + 115px), 0)'
        : 'translate3d(-170%, calc(-50% + 1vh + 115px), 0)';
    }
    return isVisible
      ? 'translate3d(calc(-18vw - 64%), calc(-50% + 0.5vh + 128px), 0)'
      : 'translate3d(-175%, calc(-50% + 0.5vh + 128px), 0)';
  };

  // Arch coordinate offsets for the 5 circular ingredients in Scene 2
  const getIngredientArchTransform = (index: number) => {
    const desktopOffsets = [
      { x: '-31vw', y: '8vh' },
      { x: '-17.5vw', y: '-13vh' },
      { x: '0vw', y: '-21vh' },
      { x: '17.5vw', y: '-13vh' },
      { x: '31vw', y: '8vh' },
    ];
    const tabletOffsets = [
      { x: '-34vw', y: '5vh' },
      { x: '-19vw', y: '-13vh' },
      { x: '0vw', y: '-20vh' },
      { x: '19vw', y: '-13vh' },
      { x: '34vw', y: '5vh' },
    ];
    const mobileOffsets = [
      { x: '-31vw', y: '1vh' },
      { x: '-17vw', y: '-9vh' },
      { x: '0vw', y: '-13.5vh' },
      { x: '17vw', y: '-9vh' },
      { x: '31vw', y: '1vh' },
    ];

    const table =
      viewport === 'mobile'
        ? mobileOffsets
        : viewport === 'tablet'
        ? tabletOffsets
        : desktopOffsets;
    return table[index] ?? { x: '0vw', y: '0vh' };
  };

  const transitionTiming = prefersReducedMotion
    ? 'transition-opacity duration-150'
    : 'transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]';

  const isLightNavScene = activeScene === 1 || activeScene === 2;

  return (
    <main
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[100dvh] overflow-hidden select-none bg-[#1E130C]"
      aria-label="New Noghor Story Showcase"
    >
      {/* ==================== z-0: CROSSFADING SCENE BACKGROUNDS ==================== */}

      {/* Scene 1 Background: Chitral Misty Mountain Landscape */}
      <div
        className={`absolute inset-0 z-0 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-1000 ease-out'
        } ${activeScene === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={activeScene !== 0}
      >
        <img
          src={BRAND_IMAGES.chitralHero}
          alt="Misty Chitral mountain valley in golden morning light"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div
          className="absolute inset-0 animate-mist-drift pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 90% 45% at 50% 48%, rgba(250, 245, 235, 0.16) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 14, 9, 0.56) 0%, rgba(28, 20, 12, 0.24) 42%, rgba(22, 14, 8, 0.72) 100%)',
          }}
        />
      </div>

      {/* Scene 2 Background: Warm Cream Garden Environment */}
      <div
        className={`absolute inset-0 z-0 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-1000 ease-out'
        } ${activeScene === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        style={{
          background:
            'radial-gradient(circle 900px at 50% 58%, #FFFDF8 0%, #FAF5EB 55%, #EFE4CE 100%)',
        }}
        aria-hidden={activeScene !== 1}
      />

      {/* Scene 3 Background: Warm Beige Editorial Panel */}
      <div
        className={`absolute inset-0 z-0 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-1000 ease-out'
        } ${activeScene === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        style={{
          background:
            'radial-gradient(circle 850px at 32% 52%, #F7EFE0 0%, #EFE3CE 55%, #E3D2B6 100%)',
        }}
        aria-hidden={activeScene !== 2}
      />

      {/* Scene 4 Background: Dramatic Traditional Wooden Kitchen & Pedestal */}
      <div
        className={`absolute inset-0 z-0 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-1000 ease-out'
        } ${activeScene === 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={activeScene !== 3}
      >
        <TraditionalKitchenBackdrop />
      </div>

      {/* Scene 3 Real Female Hand Layer (z-10, cradling jar from underneath) */}
      <div
        style={{
          left: '50%',
          top: '50%',
          transform: getHandTransform(),
        }}
        className={`fixed z-10 pointer-events-none w-[82vw] sm:w-[54vw] lg:w-[52vw] max-w-[760px] ${
          prefersReducedMotion
            ? 'transition-opacity duration-200'
            : 'transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${activeScene === 2 ? 'opacity-100' : 'opacity-0'}`}
      >
        <ArtisanHand />
      </div>

      {/* ==================== z-10: PERSISTENT MAIN GARLIC PICKLE PHOTO (BACK OF TEXT) ==================== */}
      <div
        style={{
          left: '50%',
          top: '50%',
          transform: getJarTransform(),
          willChange: 'transform',
        }}
        className={`fixed z-10 pointer-events-none ${transitionTiming}`}
      >
        <PickleJar
          variant="garlic"
          className="w-44 sm:w-52 md:w-56 lg:w-60"
          showShadow={activeScene !== 2}
        />
      </div>

      {/* ==================== z-20: FOREGROUND TEXT & INGREDIENT LAYERS (IN FRONT OF JAR) ==================== */}

      {/* Scene 1 Foreground: Wordmark + Tagline cleanly layered in front of jar */}
      <section
        aria-label="Hero — New Noghor"
        className={`absolute inset-0 z-20 flex flex-col items-center justify-between pt-22 sm:pt-24 pb-7 sm:pb-12 px-5 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-all duration-700 ease-out'
        } ${
          activeScene === 0
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <p className="text-[11px] sm:text-sm tracking-[0.26em] uppercase text-[#FDE68A] font-medium text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          Chitral, Pakistan
        </p>

        {/* Single-line monumental wordmark positioned cleanly in front of the main Garlic Pickle jar */}
        <div className="relative w-full flex items-center justify-center my-auto pointer-events-none">
          <h1
            className="font-serif font-bold tracking-[0.06em] text-[#FAF5EB] text-center leading-none whitespace-nowrap select-none drop-shadow-[0_8px_32px_rgba(0,0,0,0.88)]"
            style={{
              fontSize: 'clamp(2.25rem, 10.5vw, 8.75rem)',
            }}
          >
            NEW NOGHOR
          </h1>
        </div>

        <div className="flex flex-col items-center gap-3 sm:gap-4 text-center">
          <p className="font-sans text-xs sm:text-base md:text-lg tracking-[0.22em] sm:tracking-[0.24em] uppercase font-medium text-[#FAF5EB] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            AUTHENTIC TASTE. HOMEMADE LOVE.
          </p>
          <button
            type="button"
            onClick={() => goToScene(1)}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs tracking-[0.16em] uppercase text-[#FAF5EB]/95 hover:text-[#FACC15] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-md drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* Scene 2 Foreground: Fresh From Our Garden + 5 Arch Circles */}
      <section
        aria-label="Fresh From Our Garden"
        className={`absolute inset-0 z-20 flex flex-col items-center pt-20 sm:pt-24 px-5 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-700'
        } ${activeScene === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div
          className={`text-center max-w-xl mx-auto ${
            prefersReducedMotion ? '' : 'transition-all duration-700 ease-out'
          } ${
            activeScene === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h2
            className="font-serif font-semibold text-[#163B2A] tracking-tight"
            style={{ fontSize: 'clamp(1.6rem, 3.6vw, 3rem)' }}
          >
            FRESH FROM OUR GARDEN
          </h2>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-[#593E2B] max-w-md mx-auto">
            Good flavours begin with ingredients grown with care.
          </p>
        </div>

        <div className="relative flex-1 w-full max-w-6xl mx-auto">
          {GARDEN_INGREDIENTS.map((item, idx) => {
            const offset = getIngredientArchTransform(idx);
            const delayMs = activeScene === 1 && !prefersReducedMotion ? 110 + idx * 75 : 0;

            return (
              <div
                key={item.id}
                style={{
                  left: '50%',
                  top: viewport === 'mobile' ? '44%' : '52%',
                  transform:
                    activeScene === 1
                      ? `translate3d(calc(-50% + ${offset.x}), calc(-50% + ${offset.y}), 0) scale(1)`
                      : `translate3d(calc(-50% + ${offset.x}), calc(-50% + ${offset.y} + 24px), 0) scale(0.75)`,
                  transitionDelay: `${delayMs}ms`,
                }}
                className={`absolute flex flex-col items-center ${
                  prefersReducedMotion
                    ? 'transition-opacity duration-200'
                    : 'transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                } ${activeScene === 1 ? 'opacity-100' : 'opacity-0'}`}
              >
                <div className="w-[54px] h-[54px] sm:w-[96px] sm:h-[96px] lg:w-[120px] lg:h-[120px] rounded-full overflow-hidden border-2 border-[#E5D4B7] shadow-[0_12px_28px_rgba(44,29,19,0.14)] bg-[#FAF5EB] p-0.5 sm:p-1">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <span className="mt-1 sm:mt-2 text-[10px] sm:text-xs font-medium tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[#163B2A]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Scene 3 Foreground: Editorial Storytelling Copy */}
      <section
        aria-label="Homemade With Love"
        className={`absolute inset-0 z-20 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-700'
        } ${activeScene === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div
          className={`absolute inset-x-5 sm:inset-x-auto sm:right-8 md:right-12 lg:right-20 xl:right-28 ${
            viewport === 'mobile'
              ? 'bottom-5 top-auto'
              : 'top-1/2 -translate-y-1/2 w-[42vw] max-w-lg'
          }`}
        >
          <div className="space-y-2.5 sm:space-y-6">
            {[
              {
                title: 'MADE AT HOME',
                body: 'Every jar is prepared personally with attention and care.',
              },
              {
                title: 'GROWN IN OUR GARDEN',
                body: 'Our story begins with ingredients from our home garden.',
              },
              {
                title: 'A TASTE OF CHITRAL',
                body: 'Homemade pickles inspired by the flavours of our home.',
              },
            ].map((block, i) => {
              const delayMs = activeScene === 2 && !prefersReducedMotion ? 160 + i * 130 : 0;
              return (
                <div
                  key={block.title}
                  style={{ transitionDelay: `${delayMs}ms` }}
                  className={`pb-2 sm:pb-5 border-b border-[#8B6448]/25 last:border-b-0 ${
                    prefersReducedMotion
                      ? 'transition-opacity duration-200'
                      : 'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  } ${
                    activeScene === 2
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-5'
                  }`}
                >
                  <h2 className="font-serif text-sm sm:text-xl lg:text-2xl font-semibold tracking-[0.04em] text-[#163B2A]">
                    {block.title}
                  </h2>
                  <p className="mt-0.5 sm:mt-1.5 text-xs sm:text-sm lg:text-base text-[#3E2A1C] leading-snug sm:leading-relaxed">
                    {block.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scene 4 Foreground: Headline & CTA cleanly above jar & wooden pedestal */}
      <section
        aria-label="Discover New Noghor"
        className={`absolute inset-0 z-20 flex flex-col items-center pt-20 sm:pt-26 px-5 ${
          prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-700'
        } ${activeScene === 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div
          className={`text-center max-w-3xl mx-auto ${
            prefersReducedMotion
              ? ''
              : 'transition-all duration-700 ease-out delay-150'
          } ${
            activeScene === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <h2
            className="font-serif font-semibold text-[#FAF5EB] tracking-tight leading-[1.15] drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)]"
            style={{ fontSize: 'clamp(1.55rem, 3.8vw, 3.1rem)' }}
          >
            FROM OUR GARDEN,
            <br />
            STRAIGHT TO YOUR TABLE.
          </h2>

          <div className="mt-4 sm:mt-6">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 min-h-[44px] rounded-lg bg-[#FACC15] text-[#1E130C] font-medium text-sm sm:text-base hover:bg-[#FDE047] transition-all duration-200 shadow-[0_12px_30px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB]"
            >
              <span>Discover Our Pickles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== z-40: RIGHT-EDGE SCENE NAVIGATION RAIL ==================== */}
      <aside
        aria-label="Scene progress navigation"
        className="fixed right-1.5 sm:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2 sm:gap-3"
      >
        <button
          type="button"
          onClick={() => goToScene(activeScene - 1)}
          disabled={activeScene === 0}
          aria-label="Previous scene"
          className={`hidden sm:inline-flex w-8 h-8 rounded-full items-center justify-center transition-opacity cursor-pointer disabled:opacity-25 disabled:cursor-default ${
            isLightNavScene
              ? 'text-[#163B2A] hover:bg-[#163B2A]/10'
              : 'text-[#FAF5EB] hover:bg-white/10'
          }`}
        >
          <ChevronUp className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center gap-2 sm:gap-2.5">
          {SCENE_LABELS.map((label, idx) => {
            const isCurrent = activeScene === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => goToScene(idx)}
                aria-label={`Go to scene ${idx + 1}: ${label}`}
                aria-current={isCurrent ? 'step' : undefined}
                className="group relative flex items-center justify-center w-6 h-6 cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isCurrent
                      ? isLightNavScene
                        ? 'w-2.5 h-2.5 bg-[#163B2A]'
                        : 'w-2.5 h-2.5 bg-[#FACC15]'
                      : isLightNavScene
                      ? 'w-1.5 h-1.5 bg-[#593E2B]/40 group-hover:bg-[#163B2A]'
                      : 'w-1.5 h-1.5 bg-[#FAF5EB]/45 group-hover:bg-[#FAF5EB]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goToScene(activeScene + 1)}
          disabled={activeScene === TOTAL_SCENES - 1}
          aria-label="Next scene"
          className={`hidden sm:inline-flex w-8 h-8 rounded-full items-center justify-center transition-opacity cursor-pointer disabled:opacity-25 disabled:cursor-default ${
            isLightNavScene
              ? 'text-[#163B2A] hover:bg-[#163B2A]/10'
              : 'text-[#FAF5EB] hover:bg-white/10'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </aside>
    </main>
  );
};
