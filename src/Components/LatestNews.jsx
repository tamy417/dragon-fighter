import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 p-3 bg-base-200">
      <p className="text-base-100 bg-secondary py-2 px-4">Latest</p>
      <Marquee className="flex gap-5" pauseOnHover={true}>
        <h4 className="font-bold">
          Match Highlights: Germany vs Spain — as it happened !
        </h4>
        <h4 className="font-bold">
          Match Highlights: Germany vs Spain — as it happened !
        </h4>
        <h4 className="font-bold">
          Match Highlights: Germany vs Spain — as it happened !
        </h4>
      </Marquee>
    </div>
  );
};

export default LatestNews;
