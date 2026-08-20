import React, { useState } from "react";

const Card = ({ elem }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* =========================
          IMAGE
      ========================== */}

      <a
        href={elem.url}
        target="_blank"
        rel="noreferrer"
        className="block relative overflow-hidden bg-slate-200"
      >

        {/* Image Loading Skeleton */}

        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse z-10">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]"></div>
          </div>
        )}


        {/* Image Error */}

        {imageError ? (
          <div className="h-56 flex flex-col items-center justify-center bg-slate-100 text-slate-400">

            <span className="text-3xl mb-2">
              🖼️
            </span>

            <p className="text-sm font-medium">
              Image unavailable
            </p>

          </div>
        ) : (
          <img
            src={elem.download_url}
            alt={`Photo by ${elem.author}`}
            loading="lazy"
            decoding="async"
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(false);
            }}
            className={`
              h-56
              w-full
              object-cover
              transition-all
              duration-700
              ease-out
              group-hover:scale-105
              ${imageLoaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"}
            `}
          />
        )}

      </a>


      {/* =========================
          CARD CONTENT
      ========================== */}

      {!imageError && (
        <div className="p-5">

          <div className="flex items-center justify-between gap-3">

            {/* Photographer */}

            <div className="min-w-0">

              <p className="text-xs text-amber-500 uppercase tracking-wider font-bold">
                Photographer
              </p>
              <h2 className="text-lg font-bold text-slate-800 mt-1 truncate">
                {elem.author}
              </h2>

            </div>


            {/* View Button */}

            <a
              href={elem.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`View photo by ${elem.author}`}
              title="View image"
              className="
                shrink-0
                w-10
                h-10
                rounded-full
                bg-slate-100
                flex
                items-center
                justify-center
                text-slate-600
                hover:bg-amber-400
                hover:text-slate-950
                hover:scale-105
                transition-all
                duration-200
              "
            >
              ↗
            </a>

          </div>


          {/* Image ID */}

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">

            <span className="text-xs text-slate-400">
              Photo ID
            </span>

            <span className="text-xs font-semibold text-slate-500">
              #{elem.id}
            </span>

          </div>

        </div>
      )}

    </article>
  );
};

export default Card;