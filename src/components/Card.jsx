
import React from "react";

const Card = ({ elem }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

      {/* Image */}
      <a
        href={elem.url}
        target="_blank"
        rel="noreferrer"
        className="block overflow-hidden"
      >
        <div className="h-56 w-full overflow-hidden bg-slate-200">

          <img
            src={elem.download_url}
            alt={`Photo by ${elem.author}`}
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

        </div>
      </a>

      {/* Card Content */}
      <div className="p-4">

        <div className="flex items-center justify-between gap-3">

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Photographer
            </p>

            <h2 className="text-lg font-bold text-slate-800 mt-1 truncate">
              {elem.author}
            </h2>
          </div>

          <a
            href={elem.url}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-amber-400 hover:text-slate-900 transition"
            title="View image"
          >
            ↗
          </a>

        </div>

      </div>

    </div>
  );
};

export default Card;
