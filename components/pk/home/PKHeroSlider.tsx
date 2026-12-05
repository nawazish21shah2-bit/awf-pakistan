import Image from "next/image";
import { Heart, ArrowUpRight } from "lucide-react";
import { heroSlides } from "@/data/pk/home";
import enMessages from "@/messages/en.json";
import { PKNavButton } from "@/components/pk/common/PKNavButton";
import { PKHeroSliderClient } from "./PKHeroSliderClient";
import "@/app/styles/hero-slider.css";

export function PKHeroSlider() {
  const firstSlide = heroSlides[0];

  const initialSlide = (
    <div className="hero-slider__slide">
      {/* Crisp Photography Background */}
      <div className="hero-slider__media">
        <Image
          src={firstSlide.image}
          alt={firstSlide.title}
          fill
          priority
          sizes="100vw"
        />
      </div>

      {/* Directional Vignette Overlay (Leaves Photo Natural on the side) */}
      <div className="hero-slider__overlay" aria-hidden="true" />

      {/* Main Content Presentation */}
      <div className="hero-slider__content">
        <div className="hero-slider__intro">
          {/* Status & Category Pill */}
          <div className="hero-slider__badge">
            <span className="hero-slider__badge-dot" />
            <span>{`100% Zakat Verified • ${firstSlide.category || "Field Mission"}`}</span>
          </div>

          {/* Brand Monogram Identity */}
          <div className="hero-slider__brand">
            <span className="hero-slider__brand-mark">AWF PAKISTAN</span>
            <span className="hero-slider__brand-divider" aria-hidden="true" />
            <span className="hero-slider__brand-full hidden md:block">
              Arrahman Welfare Foundation
            </span>
          </div>

          {/* Prominent Editorial Title */}
          <h1 className="hero-slider__title">{firstSlide.title}</h1>

          {/* Clear Description Paragraph */}
          <p className="hero-slider__text">{firstSlide.description}</p>

          {/* Action Buttons */}
          <div className="hero-slider__actions">
            <PKNavButton
              href={firstSlide.donateUrl || "/donate"}
              loadingText="Opening..."
              className="hero-slider__btn-primary"
            >
              <Heart className="w-5 h-5 fill-white text-white" />
              <span>{enMessages.hero.donateBtn || "Donate Now"}</span>
            </PKNavButton>

            <PKNavButton
              href={firstSlide.learnMoreHref || "/projects"}
              loadingText="Opening..."
              className="hero-slider__btn-secondary"
            >
              <span>{enMessages.hero.projectsBtn || "Explore Project"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </PKNavButton>
          </div>
        </div>
      </div>
    </div>
  );

  return <PKHeroSliderClient slides={heroSlides} initialSlide={initialSlide} />;
}
