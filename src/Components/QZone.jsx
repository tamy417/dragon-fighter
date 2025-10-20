import React from "react";
import swimmingImg from "../assets/swimming.png";
import playgroundImg from "../assets/playground.png";
import classroomImg from "../assets/class.png";

const QZone = () => {
  return (
    <div className="bg-base-200 my-5 py-3">
      <h1 className="font-bold my-5">Q-Zone</h1>
      <div className="space-y-5 text-center ">
        <img className="ml-10" src={swimmingImg} alt="" />
        <img className="ml-10" src={playgroundImg} alt="" />
        <img className="ml-10" src={classroomImg} alt="" />
      </div>
    </div>
  );
};

export default QZone;
