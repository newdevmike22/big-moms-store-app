import { FaFacebook, FaInstagramSquare, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GrPaypal } from "react-icons/gr";
import { RiMastercardFill } from "react-icons/ri";
import { FaCcVisa } from "react-icons/fa6";
import { Link } from "react-router-dom";

const today = new Date();

const Footer = () => {
  return (
    <footer className="bg-[#bf0404] w-full mt-10 p-10 text-center">
      <h1 className="text-white font-semibold flex justify-center gap-6 mb-4">
        <Link to="/About" className="hover:text-[#d6d4d4]" href="/">
          About
        </Link>{" "}
        |{" "}
        <Link to="/Legal" className="hover:text-[#d6d4d4]" href="/">
          Legal
        </Link>{" "}
        |{" "}
        <Link to="/Contact" className="hover:text-[#d6d4d4]" href="/">
          Contact
        </Link>
      </h1>
      {/* Social Icons */}
      <div className="flex justify-center flex-wrap">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-white text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl m-2 transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <FaFacebook />
        </a>

        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl m-2 transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <FaXTwitter />
        </a>

        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-white text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl m-2 transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <FaPinterest />
        </a>

        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-white text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl m-2 transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <FaInstagramSquare />
        </a>

        <div
          className="text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl pl-4 m-2 transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <GrPaypal />
        </div>
        <div
          className="text-white text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl m-2 flex items-center justify-center transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <RiMastercardFill />
        </div>
        <div
          className="text-white text-white text-xl
    sm:text-1xl
    md:text-2xl
    lg:text-3xl m-2 flex items-center justify-center transition-colors duration-300 hover:text-[#d6d4d4]"
        >
          <FaCcVisa />
        </div>
      </div>

      {/* Copyright */}
      <p className="text-white text-xs font-semibold mt-4">
        &copy; BIG MOM'S COOKIES <span className="text-white">{today.getFullYear()}</span> - All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
