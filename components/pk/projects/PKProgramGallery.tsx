"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

const PKProgramGalleryModal = dynamic(
  () => import("./PKProgramGalleryModal").then((m) => m.PKProgramGalleryModal),
  { ssr: false }
);

interface PKProgramGalleryProps {
  title: string;
  images: string[];
}

export function PKProgramGallery({ title, images }: PKProgramGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOpen = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-3 pt-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold uppercase tracking-wider text-primary">
          Project Photo Gallery
        </h4>
        <span className="text-xs text-muted font-medium">
          {images.length} photo{images.length > 1 ? "s" : ""}
        </span>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => handleOpen(idx)}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label={`View photo ${idx + 1} of ${title}`}
          >
            <Image
              src={src}
              alt={`Gallery image ${idx + 1} for ${title}`}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 200px"
            />
            <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="p-2 rounded-full bg-white/90 text-primary shadow-sm">
                <Maximize2 className="w-4 h-4" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Fullscreen Lightbox Modal (loaded only when opened) */}
      {isOpen && (
        <PKProgramGalleryModal
          title={title}
          images={images}
          currentIndex={currentIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelect={setCurrentIndex}
        />
      )}
    </div>
  );
}
