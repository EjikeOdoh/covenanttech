import React from "react";
import Link from "next/link";
import { BsWhatsapp } from "react-icons/bs";

const Bubble = () => {
  return (
    <Link
      href="https://wa.me/+2348032178453"
      target="_blank"
      rel="noopener noreferrer"
      className="w-16 h-16 z-5 bg-gray-900 dark:bg-white rounded-full fixed right-2 bottom-12 flex justify-center items-center p-4 sm:hidden ease-in duration-300 motion-safe:animate-bounce"
    >
      <BsWhatsapp size={40} className="text-green-500" />
    </Link>
  );
};

export default Bubble;
