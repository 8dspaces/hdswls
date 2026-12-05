"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { useLocale } from "@/components/locale-provider";
import { heroSlides, homeCopy } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

const AUTOPLAY_INTERVAL = 6000;

/**
 * 渲染暂停图标。
 *
 * @returns 暂停图标。
 */
function PauseIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d="M9 6v12M15 6v12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 渲染播放图标。
 *
 * @returns 播放图标。
 */
function PlayIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M9 6l9 6-9 6V6z" fill="currentColor" />
    </svg>
  );
}

/**
 * 渲染上一张图标。
 *
 * @returns 左箭头图标。
 */
function PreviousIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M14.5 5.5L8 12l6.5 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 渲染下一张图标。
 *
 * @returns 右箭头图标。
 */
function NextIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M9.5 5.5L16 12l-6.5 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 渲染首页全幅轮播首屏，包含自动播放、手动切换与暂停控制。
 *
 * @returns 首页轮播首屏。
 */
export function HeroCarousel(): React.JSX.Element {
  const { locale } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    /**
     * 同步系统的减弱动效设置。
     */
    const updateMotionPreference = (): void => {
      setPrefersReducedMotion(motionQuery.matches);
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    /**
     * 同步页面可见性，切换标签页时暂停自动播放。
     */
    const updateVisibility = (): void => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      motionQuery.removeEventListener("change", updateMotionPreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const isPlaying =
    !isHovered &&
    !isFocusWithin &&
    !isManuallyPaused &&
    isDocumentVisible &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length);
    }, AUTOPLAY_INTERVAL);

    return () => {
      window.clearInterval(timer);
    };
  }, [isPlaying, activeIndex]);

  /**
   * 切换到指定轮播图，索引越界时循环。
   *
   * @param index 目标轮播图索引。
   */
  const goToSlide = useCallback((index: number): void => {
    const count = heroSlides.length;
    setActiveIndex(((index % count) + count) % count);
  }, []);

  const activeSlide = heroSlides[activeIndex];
  const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    heroSlides.length,
  ).padStart(2, "0")}`;

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label={getLocalizedText(homeCopy.carouselLabel, locale)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
    >
      <div className="hero-slides" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.image}
            className={`hero-slide${index === activeIndex ? " is-active" : ""}`}
            src={getAssetPath(slide.image)}
            alt=""
            width={1920}
            height={1280}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            decoding="async"
          />
        ))}
      </div>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-carousel-inner">
        <div className="hero-carousel-copy">
          <h1>{getLocalizedText(homeCopy.heroTitle, locale)}</h1>
          <div className="hero-actions">
            <Link className="btn" href="/products" prefetch={false}>
              {getLocalizedText(homeCopy.heroPrimary, locale)}
            </Link>
            <Link className="text-link" href="/contact" prefetch={false}>
              {getLocalizedText(homeCopy.heroSecondary, locale)}
            </Link>
          </div>
        </div>

        <div className="hero-carousel-bar">
          <p className="hero-caption">
            <span className="hero-caption-index num">{counter}</span>
            <span className="hero-caption-label">
              {getLocalizedText(activeSlide.label, locale)}
            </span>
          </p>

          <div className="hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={`dot-${slide.image}`}
                type="button"
                className="hero-dot"
                aria-label={`${getLocalizedText(homeCopy.carouselTarget, locale)} ${
                  index + 1
                }`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>

          <div className="hero-controls">
            {!prefersReducedMotion && (
              <button
                type="button"
                className="hero-control"
                aria-label={getLocalizedText(
                  isManuallyPaused ? homeCopy.carouselPlay : homeCopy.carouselPause,
                  locale,
                )}
                onClick={() => setIsManuallyPaused((paused) => !paused)}
              >
                {isManuallyPaused ? <PlayIcon /> : <PauseIcon />}
              </button>
            )}
            <button
              type="button"
              className="hero-control"
              aria-label={getLocalizedText(homeCopy.carouselPrevious, locale)}
              onClick={() => goToSlide(activeIndex - 1)}
            >
              <PreviousIcon />
            </button>
            <button
              type="button"
              className="hero-control"
              aria-label={getLocalizedText(homeCopy.carouselNext, locale)}
              onClick={() => goToSlide(activeIndex + 1)}
            >
              <NextIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
