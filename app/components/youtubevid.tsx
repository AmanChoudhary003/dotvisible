"use client";
import { useState, useEffect } from "react";

interface YoutubeModelProp {
  videoId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function YoutubeVid({
  videoId,
  isOpen,
  onClose,
}: YoutubeModelProp) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <div>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-video w-full max-w-3xl rounded-lg bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute  -top-9 right-0 cursor-pointer text-3xl leading-none text-white hover:text-gray-300"
            >
              &times;
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              allow=" encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full rounded-lg border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}
