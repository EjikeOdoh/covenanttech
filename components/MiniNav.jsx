import Link from "next/link";
import React from "react";
import { RxCaretRight } from "react-icons/rx";

const MiniNav = ({ page, url }) => {
  return (
    <div className="p-10 text-xl font-bold sm:hidden dark:bg-gray-900">
      <div className="flex gap-2 justify-center items-center  dark:text-white">
        <Link href="/">Home</Link>
        <RxCaretRight />
        <Link href={url} className="text-sky-400 font-bold">
          {page}
        </Link>
      </div>
    </div>
  );
};

export default MiniNav;
