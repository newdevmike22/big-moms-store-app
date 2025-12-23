import { useEffect, useState } from "react";
import { HiMenu } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { FaCookieBite } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import BigMomLogo from "/images/big_mom_logo.webp";
import { Link } from "react-router-dom";

const Navigation = ({ onSignIn = () => {}, cartCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }, [isOpen]);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-[1200px] mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold z-20">
          <img className="w-[225px] h-[auto]" src={BigMomLogo} alt="Big Mom's Cookies logo" />
        </Link>

        {!isOpen && (
          <button onClick={toggleMenu} className="cursor-pointer md:hidden hover:text-[#666565]">
            <HiMenu size={30} />
          </button>
        )}

        {isOpen && (
          <button onClick={toggleMenu} className="cursor-pointer md:hidden z-20 hover:text-[#b50407]">
            <IoClose size={30} />
          </button>
        )}

        {isOpen ? (
          <div className="bg-white overflow-y-hidden fixed z-10 top-0 left-0 w-screen min-h-screen flex justify-center items-center flex-col gap-10 duration-300 ease-in">
            <Link className="text-2xl font-bold" to="/Menu">
              <span className="inline-flex items-center gap-2 uppercase text-black hover:text-[#666565]">
                <FaCookieBite />
                Menu
              </span>
            </Link>

            {/* MOBILE SIGN IN */}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onSignIn();
              }}
              className="bg-black hover:bg-[#666565] text-white px-6 py-2 rounded-md"
            >
              <span className="inline-flex items-center gap-2 uppercase">
                <FaUserAlt />
                Sign In
              </span>
            </button>

            <div className="relative">
              <Link to="/cart" className="text-2xl font-bold text-[#f50511] hover:text-[#666565]">
                <FaShoppingCart />
              </Link>
              {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>}
            </div>
          </div>
        ) : (
          <div className="bg-gray-800 overflow-y-hidden fixed z-10 top-0 left-[-150%] w-screen min-h-screen flex justify-center items-center flex-col gap-10 duration-300 ease-in"></div>
        )}

        <div className="items-center gap-4 hidden md:flex">
          <Link to="/Menu">
            <span className="inline-flex items-center gap-2 uppercase text-[1.25rem] text-black hover:text-[#666565]">
              <FaCookieBite />
              Menu
            </span>
          </Link>
        </div>

        <div className="items-center gap-4 hidden md:flex">
          {/* DESKTOP SIGN IN */}
          <button type="button" onClick={onSignIn} className="bg-black hover:bg-[#666565] text-white px-6 py-2 rounded-md">
            <span className="inline-flex items-center gap-2 uppercase">
              <FaUserAlt />
              Sign In
            </span>
          </button>

          <div className="relative">
            <Link to="/cart" className="text-2xl font-bold text-[#f50511] hover:text-[#666565]">
              <FaShoppingCart />
            </Link>
            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
