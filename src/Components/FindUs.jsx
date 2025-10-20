import React from "react";
import { FaInstalod } from "react-icons/fa";
import {
  FaFacebook,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa6";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold mb-4">Find Us On</h2>
      <div>
        <div className="join join-vertical w-full">
          <button className="btn bg-base-100 join-item">
            <FaFacebook className="mr-2" size={20}></FaFacebook> Facebook
          </button>
          <button className="btn bg-base-100 join-item">
            <FaTwitter className="mr-2" size={20}></FaTwitter> Twitter
          </button>
          <button className="btn bg-base-100 join-item">
            <FaInstagram className="mr-2" size={20}></FaInstagram> Instagram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
