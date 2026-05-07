"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  videoId: string;
  thumbnail: string;
  title?: string;
}

export default function YoutubeEmbed({ videoId, thumbnail, title = "YouTube video" }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden rounded-t-2xl"
      style={{ paddingBottom: "56.25%" }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="absolute inset-0 w-full h-full group"
          aria-label={`Putar video: ${title}`}
        >
          {/* Thumbnail */}
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover"
            priority
          />

          {/* Dark overlay on hover */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-500 transition-all duration-200 group-hover:scale-110 flex items-center justify-center shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              <svg
                className="w-7 h-7 sm:w-9 sm:h-9 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
