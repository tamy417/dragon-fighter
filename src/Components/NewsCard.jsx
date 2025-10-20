import React, { useState } from "react";
import { CgBookmark } from "react-icons/cg";
import { FaEye, FaStar, FaShareAlt } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
    others,
    tags,
  } = news;

  const [showFullText, setShowFullText] = useState(false);

  // Format the published date from author.published_date
  const date = new Date(author.published_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Limit details to 200 characters
  const shortText =
    details.length > 200 ? details.slice(0, 200) + "..." : details;

  return (
    <div className="card w-full shadow-md  bg-base-200">
      {/* Author Section */}
      <div className="flex justify-between items-center p-4 border-b border-base-200">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-12 rounded-full">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <p className="font-semibold text-base">{author.name}</p>
            <p className="text-sm text-gray-500">{date}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-500">
          <CgBookmark size={22} className="cursor-pointer hover:text-primary" />
          <FaShareAlt size={18} className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Thumbnail */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-64 object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <h2 className="card-title text-lg font-bold">{title}</h2>

        {/* Description with Read More */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {showFullText ? details : shortText}
        </p>
        {details.length > 200 && (
          <button
            onClick={() => setShowFullText(!showFullText)}
            className="text-amber-500 font-medium text-sm mt-1 hover:underline hover:text-black w-fit bg-amber-50  px-2 py-1 rounded-xl"
          >
            {showFullText ? "Read Less" : "Read More"}
          </button>
        )}

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <div key={i} className="badge badge-outline text-xs">
              #{tag}
            </div>
          ))}
          {others.is_trending && (
            <div className="badge badge-warning text-xs capitalize">
              {rating.badge}
            </div>
          )}
          {others.is_today_pick && (
            <div className="badge badge-success text-xs">Today's Pick</div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 pt-3 border-t border-base-200">
          <div className="flex items-center gap-2">
            {/* Show stars based on rating.number (max 5 stars) */}
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={`${
                  i < Math.round(rating.number)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}

            <span className="text-sm font-medium ml-2">{rating.number}</span>

            <FaEye className="ml-3 text-gray-500" />
            <span className="text-sm text-gray-600">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
