"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { Heart, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { PKNavButton } from "@/components/pk/common/PKNavButton";
import { cn } from "@/lib/cn";

export interface HeroSlideData {
  id: number;
  title: string;
  urduTitle: string;
  description: string;
  image: string;
  category: string;
  categoryUrdu: string;
  donateUrl: string;
  learnMoreHref: string;
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10.438 5.489c0.451-0.451 1.161-0.451 1.613 0 0.436 0.436 0.436 1.161 0 1.596l-8.176 8.176h26.981c0.629 0 1.145 0.5 1.145 1.129s-0.516 1.145-1.145 1.145h-26.981l8.176 8.161c0.436 0.451 0.436 1.178 0 1.613-0.451 0.451-1.161 0.451-1.613 0l-10.112-10.112c-0.436-0.436-0.436-1.161 0-1.596l10.112-10.112z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M21.548 5.088c-0.436-0.451-1.162-0.451-1.613 0-0.436 0.436-0.436 1.162 0 1.596l8.177 8.177h-26.984c-0.629 0.001-1.129 0.501-1.129 1.13s0.5 1.145 1.129 1.145h26.984l-8.177 8.162c-0.436 0.451-0.436 1.178 0 1.613 0.451 0.451 1.178 0.451 1.613 0l10.113-10.113c0.451-0.436 0.451-1.162 0-1.596l-10.113-10.114z" />
    </svg>
  );
}

export function PKHeroSliderClient({
  slides,
  initialSlide,
}: {
  slides: HeroSlideData[];
  initialSlide: React.ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0]);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const { isUrdu, t } = useI18n();

  const ensureLoaded = useCallback((index: number) => {
    setLoadedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % slides.length) + slides.length) % slides.length;
      ensureLoaded(normalized);
      setActiveIndex(normalized);
    },
    [ensureLoaded, slides.length]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || slides.length <= 1) return;

    // Preload the next slide 1s before the 6s cross-fade after page settles
    const nextIdx = (activeIndex + 1) % slides.length;
    const preloadTimer = window.setTimeout(() => {
      ensureLoaded(nextIdx);
    }, 5000);

    const advanceTimer = window.setTimeout(() => {
      goTo(nextIdx);
    }, 6000);

    return () => {
      window.clearTimeout(preloadTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [activeIndex, ensureLoaded, goTo, isPaused, prefersReducedMotion, slides.length]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) < 40) return;

    const swipedNext = isUrdu ? deltaX > 0 : deltaX < 0;
    if (swipedNext) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <section
      className={cn("hero-slider", isUrdu && "hero-slider--rtl")}
      aria-label="Featured humanitarian initiatives in Pakistan"
      dir={isUrdu ? "rtl" : "ltr"}
      onMouseEnter={() => {
        setIsPaused(true);
        ensureLoaded((activeIndex + 1) % slides.length);
      }}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStartX.current = null;
      }}
    >
      {/* Subtle Warm Accent Glow */}
      <div className="hero-slider__glow" aria-hidden="true" />

      <div className="hero-slider__track">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLoaded = loadedIndices.includes(index);

          if (index === 0 && !isUrdu) {
            return (
              <div
                key={slide.id || index}
                className={cn(
                  "hero-slider__slide-layer",
                  isActive && "hero-slider__slide-layer--active"
                )}
                aria-hidden={!isActive}
              >
                {initialSlide}
              </div>
            );
          }

          if (!isLoaded) return null;

          return (
            <div
              key={slide.id || index}
              className={cn(
                "hero-slider__slide-layer",
                isActive && "hero-slider__slide-layer--active"
              )}
              aria-hidden={!isActive}
            >
              <div className="hero-slider__slide">
                <div className="hero-slider__media">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                  />
                </div>

                <div className="hero-slider__overlay" aria-hidden="true" />

                <div className="hero-slider__content">
                  <div className="hero-slider__intro">
                    <div className="hero-slider__badge">
                      <span className="hero-slider__badge-dot" />
                      <span>
                        {isUrdu
                          ? `۱۰۰٪ تصدیق شدہ زکوٰۃ • ${slide.categoryUrdu || "امدادی مشن"}`
                          : `100% Zakat Verified • ${slide.category || "Field Mission"}`}
                      </span>
                    </div>

                    <div className="hero-slider__brand">
                      <span className="hero-slider__brand-mark">
                        {isUrdu ? "الرحمٰن ویلفیئر فاؤنڈیشن" : "AWF PAKISTAN"}
                      </span>
                      <span className="hero-slider__brand-divider" aria-hidden="true" />
                      <span className="hero-slider__brand-full hidden md:block">
                        {isUrdu ? "پاکستان مشن" : "Arrahman Welfare Foundation"}
                      </span>
                    </div>

                    {index === 0 ? (
                      <h1
                        className={cn(
                          "hero-slider__title",
                          isUrdu && "hero-slider__title--urdu"
                        )}
                      >
                        {isUrdu ? slide.urduTitle : slide.title}
                      </h1>
                    ) : (
                      <h2
                        className={cn(
                          "hero-slider__title",
                          isUrdu && "hero-slider__title--urdu"
                        )}
                      >
                        {isUrdu ? slide.urduTitle : slide.title}
                      </h2>
                    )}

                    <p className="hero-slider__text">{slide.description}</p>

                    <div className="hero-slider__actions">
                      <PKNavButton
                        href={slide.donateUrl || "/donate"}
                        loadingText={isUrdu ? "لوڈ ہو رہا ہے..." : "Opening..."}
                        className="hero-slider__btn-primary"
                        tabIndex={isActive ? undefined : -1}
                      >
                        <Heart className="w-5 h-5 fill-white text-white" />
                        <span>{isUrdu ? "عطیہ کریں" : t("hero.donateBtn", "Donate Now")}</span>
                      </PKNavButton>

                      <PKNavButton
                        href={slide.learnMoreHref || "/projects"}
                        loadingText={isUrdu ? "لوڈ ہو رہا ہے..." : "Opening..."}
                        className="hero-slider__btn-secondary"
                        tabIndex={isActive ? undefined : -1}
                      >
                        <span>
                          {isUrdu ? "منصوبہ دیکھیں" : t("hero.projectsBtn", "Explore Project")}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </PKNavButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Glassmorphic Arrow Controls */}
      <button
        type="button"
        onClick={goPrev}
        onMouseEnter={() => ensureLoaded((activeIndex - 1 + slides.length) % slides.length)}
        className="hero-slider__nav hero-slider__nav--prev"
        aria-label="Previous slide"
      >
        <ArrowLeftIcon />
      </button>
      <button
        type="button"
        onClick={goNext}
        onMouseEnter={() => ensureLoaded((activeIndex + 1) % slides.length)}
        className="hero-slider__nav hero-slider__nav--next"
        aria-label="Next slide"
      >
        <ArrowRightIcon />
      </button>

      {/* Pagination Pill Dots */}
      <div className="hero-slider__dots" role="tablist" aria-label="Hero slides">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id || index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goTo(index)}
              onMouseEnter={() => ensureLoaded(index)}
              className={cn(
                "hero-slider__dot",
                isActive && "hero-slider__dot--active"
              )}
            />
          );
        })}
      </div>
    </section>
  );
}
