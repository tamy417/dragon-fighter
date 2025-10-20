import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";
const Header = () => {
  return (
    <div className="flex flex-col justify-center items-center my-5 p-5">
      <img className="w-[400px]" src={logo} alt="" />
      <p className="p-3 text-accent">Journalism Without Fear or Favour</p>

      <p className="font-semibold text-accent">
        <span className="text-black">{format(new Date(), "EEEE,")}</span>
        {format(new Date(), " MMMM MM, yyyy")}
      </p>
    </div>
  );
};

export default Header;
