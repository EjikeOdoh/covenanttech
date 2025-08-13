import React from "react";
import Link from "next/link";
import Image from "next/image";

import mobileLogo from "../public/mobile-logo.png";

import { BsFacebook, BsLinkedin, BsTwitter } from "react-icons/bs";

const Footer = () => {
  const date = new Date().getFullYear();

  return (
    <footer
      className={`max-w-[1440px] m-auto grid bg-blue-50 font-bold dark:bg-sky-950 dark:text-white ease-in duration-300 `}
    >
      <div className="justify-between items-top hidden lg:flex p-6 mx-6 ">
        <div className="">
          <div className="mt-4">
            <Link href="/">
              <div className="flex justify-center items-center gap-2">
                <Image src={mobileLogo} alt="logo" className="w-[4rem]" />
                <div className="border-l-4 border-black dark:border-white p-2 ease-in duration-300">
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
            </Link>
          </div>
        </div>
        <address className="text-xs pt-4">
          24, Lawanson Road <br /> Itire, Lawanson <br /> Surulere, Lagos
        </address>{" "}
        <address className="text-xs pt-4">
          <a href="mailto:soluwawumiju@covenanttechs.com" className=" ">
            soluwawumiju@covenanttechs.com
          </a>
          <br />
          <br />
          <a href="tel: +234-8032178453" className=" ">
            +234-8032178453{" "}
          </a>{" "}
          <br />
          <a href="tel:+234-7070024875" className=" ">
            +234-7070024875{" "}
          </a>
        </address>
        <div className="flex flex-col justify-start gap-y-2 pt-4">
          <Link
            href="https://www.facebook.com"
            className="flex items-center gap-1 py-1 hover:text-sky-400"
          >
            <BsFacebook /> <span className="text-xs">Facebook</span>
          </Link>

          <Link
            href="https://www.linkedin.com/company/convenant-technologies/"
            className="flex items-center gap-1 py-1 hover:text-sky-400"
          >
            <BsLinkedin />
            <span className="text-xs">LinkedIn</span>
          </Link>

          <Link
            href="https://www.twitter.com"
            className="flex items-center gap-1 py-1 hover:text-sky-400 "
          >
            <BsTwitter />
            <span className="text-xs">Twitter</span>
          </Link>
        </div>
      </div>
      <div className="flex justify-center items-center text-xs font-bold bg-sky-400 text-white p-3">
        Copyright © Covenant Technologies, {date}
      </div>
    </footer>
  );
};

export default Footer;
