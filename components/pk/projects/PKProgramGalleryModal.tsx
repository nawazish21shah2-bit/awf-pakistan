"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface PKProgramGalleryModalProps {
  title: string;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelect: React.Dispatch<React.SetStateAction<number>>;
}

export function PKProgramGalleryModal({
  title,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  onSelect,
}: PKProgramGalleryModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/95 flex flex-col justify-between p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image gallery`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-white z-10">
        <span className="text-xs sm:text-sm font-medium tracking-wide text-white/80">
          {title} &bull; Photo {currentIndex + 1} of {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none"
          aria-label="Close photo gallery"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Center Image with Navigation Buttons */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <button
          type="button"
          onClick={onPrev}
          className="absolute left-2 sm:left-4 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all transform hover:scale-110 focus:outline-none"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        <div className="relative w-full h-full max-w-5xl max-h-[75vh]">
          <Image
            src={images[currentIndex]}
            alt={`Photo ${currentIndex + 1} of ${title}`}
            fill
            className="object-contain"
            sizes="(max-width: 1200px) 95vw, 1200px"
            priority
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          className="absolute right-2 sm:right-4 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all transform hover:scale-110 focus:outline-none"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>
      </div>

      {/* Bottom Thumbnails Strip */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 max-w-4xl mx-auto px-4">
        {images.map((src, idx) => (
          <button
            key={`thumb-${src}-${idx}`}
            type="button"
            onClick={() => onSelect(idx)}
            className={`relative w-14 h-10 sm:w-20 sm:h-14 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
              currentIndex === idx
                ? "border-accent scale-105 shadow-glow"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
            aria-label={`Thumbnail ${idx + 1}`}
          >
            <Image
              src={src}
              alt={`Thumbnail ${idx + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
