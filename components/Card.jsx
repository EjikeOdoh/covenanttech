import Link from "next/link";
import React from "react";

const Card = ({ Icon, title, path }) => {
  return (
    <Link href={`/services/#${path}`}>
      <article className=" flex flex-col justify-center items-center gap-5 w-[200] sm:w-[300] bg-white text-black p-4 hover:bg-black hover:text-white dark:bg-gray-900 dark:text-white ease-in duration-300">
        <div className="text-sky-400">{Icon}</div>
        <p className="text-center font-semibold text-sm sm:text-base">
          {title}
        </p>
      </article>
    </Link>
  );
};

export default Card;
