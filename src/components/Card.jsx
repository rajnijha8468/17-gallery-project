
import React from "react";

const Card = (props) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      <a href={props.elem.url} target="_blank" rel="noreferrer">
        <div className="h-40 w-44 overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src={props.elem.download_url}
            alt={props.elem.author}
          />
        </div>

        <h2 className="font-bold text-lg p-2">
          {props.elem.author}
        </h2>
      </a>
    </div>
  );
};

export default Card;
