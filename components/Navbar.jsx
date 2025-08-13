import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { BiHomeAlt2 } from "react-icons/bi";
import {
  AiOutlinePhone,
  AiOutlineTeam,
  AiOutlineCloseSquare,
} from "react-icons/ai";
import { BsBriefcase, BsCommand, BsWhatsapp } from "react-icons/bs";

import mobileLogo from "../public/mobile-logo.png";

import Toggle from "./Toggler";

const Navbar = () => {
  const router = useRouter();

  const [nav, setNav] = useState(false);
  const [color, setColor] = useState("white");
  const [bgColor, setBgColor] = useState("transparent");
  const [logo, setLogo] = useState(false);

  useEffect(() => {
    const changeBg = () => {
      if (window.scrollY >= 90) {
        setColor("black");
        setBgColor("white");
        setLogo(true);
      } else {
        setColor("white");
        setBgColor("transparent");
        setLogo(false);
      }
    };

    window.addEventListener("scroll", changeBg);
  });

  const handleNav = () => {
    setNav(!nav);
  };

  return (
    <nav
      style={{ backgroundColor: `${bgColor}` }}
      className={`fixed left-0 top-0 w-full z-10 ease-in duration-300 py-2`}
    >
      <div className="max-w-[1440px] m-auto flex justify-between items-center px-4">
        <div className="">
          <Link href="/" className="hidden lg:flex">
            {logo ? (
              <div className="flex justify-center items-center gap-2">
                <Image src={mobileLogo} alt="logo" className="w-[4rem]" />
                <div className="border-l-4 border-black p-2">
                  <h1 className="text-2xl tracking-wide font-bold">
                    Covenant Technologies
                  </h1>
                  <p
                    style={{ fontSize: "8px", letterSpacing: "2.7px" }}
                    className="text-justify text-semibold p-1"
                  >
                    INNOVATIVE SOLUTIONS WITH EFFICIENCY
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex justify-center items-center gap-2">
                <Image src={mobileLogo} alt="logo" className="w-[4rem]" />
                <div className="border-l-4 border-white p-2 text-white">
                  <h1 className="text-2xl  font-bold tracking-wide">
                    Covenant Technologies
                  </h1>
                  <p
                    style={{ fontSize: "8px", letterSpacing: "2.7px" }}
                    className="text-justify text-semibold p-1"
                  >
                    INNOVATIVE SOLUTIONS WITH EFFICIENCY
                  </p>
                </div>
              </div>
            )}
          </Link>
          <Link href="/" className="lg:hidden">
            <div className="flex flex-col justify-center items-center">
              <Image src={mobileLogo} alt="logo" className="w-[3rem]" />
              <span
                className={`text-xs font-bold ${
                  logo ? "text-black" : "text-white"
                }`}
              >
                Covenant
              </span>
              <span
                style={{ fontSize: "8px" }}
                className="text-sky-400 font-bold mt-[-2px]"
              >
                Technologies
              </span>
            </div>
          </Link>
        </div>
        <ul style={{ color: `${color}` }} className="hidden sm:flex gap-5">
          <li className={`p-4 text-sm hover:text-sky-400 relative font-bold`}>
            <Link href="/">Home</Link>
            <span
              className={`absolute top-0  left-[50%] ${
                router.pathname == "/" ? "active" : ""
              }`}
            ></span>
          </li>
          <li className="p-4 text-sm hover:text-sky-400 relative font-bold">
            <Link href="/about">About Us</Link>
            <span
              className={`absolute top-0  left-[50%] ${
                router.pathname == "/about" ? "active" : ""
              }`}
            ></span>
          </li>
          <li className="p-4 text-sm hover:text-sky-400 relative font-bold">
            <Link href="/services">Services</Link>
            <span
              className={`absolute top-0  left-[50%] ${
                router.pathname == "/services" ? "active" : ""
              }`}
            ></span>
          </li>

          <li className="p-4 text-sm hover:text-sky-400 relative font-bold">
            <Link href="/training">Training</Link>
            <span
              className={`absolute top-0  left-[50%] ${
                router.pathname == "/training" ? "active" : ""
              }`}
            ></span>
          </li>

          <li className="p-4 text-sm hover:text-sky-400 relative font-bold">
            <Link href="/contact">Contact Us</Link>
            <span
              className={`absolute top-0  left-[50%] ${
                router.pathname == "/contact" ? "active" : ""
              }`}
            ></span>
          </li>
        </ul>
        <Toggle textColor={color} />
        <Link
          href="https://wa.me/+2348032178453"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 z-5 bg-green-500 rounded-full justify-center items-center p-4 hidden md:flex ease-in duration-300 motion-safe:animate-bounce"
        >
          <BsWhatsapp size={40} className="text-white" />
        </Link>

        <div
          onClick={handleNav}
          className="block sm:hidden z-10 hover:text-sky-400"
        >
          {nav ? (
            <AiOutlineCloseSquare size="3rem" color="white" />
          ) : (
            <HiMenuAlt1 size="2rem" color={logo ? "" : "white"} />
          )}
        </div>
      </div>

      {/* mobile menu */}

      <div
        className={
          nav
            ? "sm:hidden absolute top-0 left-0 right-0 bottom-0 flex justify-center items-center w-full h-screen bg-black text-center ease-in duration-300"
            : "sm:hidden absolute top-0 left-[-100%] right-0 bottom-0 flex justify-center items-center w-full h-screen bg-black text-center ease-in duration-300"
        }
      >
        <ul>
          <li
            className="p-4 text-3xl  text-white hover:text-sky-400"
            onClick={handleNav}
          >
            <Link href="/" className="flex justify-center items-center gap-5">
              {" "}
              <BiHomeAlt2 />
              <span>Home</span>
            </Link>
          </li>
          <li
            className="p-4 text-3xl gap-5 text-white hover:text-sky-400"
            onClick={handleNav}
          >
            <Link
              href="/about"
              className="flex justify-center items-center gap-5"
            >
              {" "}
              <AiOutlineTeam />
              <span>About Us</span>
            </Link>
          </li>
          <li
            className="p-4 text-3xl gap-5 text-white hover:text-sky-400"
            onClick={handleNav}
          >
            <Link
              href="/services"
              className="flex justify-center items-center gap-5"
            >
              <BsBriefcase />
              <span>Services</span>
            </Link>
          </li>

          <li
            className="p-4 text-3xl gap-5 text-white hover:text-sky-400"
            onClick={handleNav}
          >
            <Link
              href="/training"
              className="flex justify-center items-center gap-5"
            >
              <BsCommand />
              <span>Training</span>
            </Link>
          </li>

          <li
            className="p-4 text-3xl text-white hover:text-sky-400"
            onClick={handleNav}
          >
            <Link
              href="/contact"
              className="flex justify-center items-center gap-5"
            >
              {" "}
              <AiOutlinePhone />
              <span>Contact Us</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

// use hidden class as default property and then use md:flex as it will hide the div for breakpoints below md and show it on all the breakpoints above md
