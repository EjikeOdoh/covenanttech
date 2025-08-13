import React from "react";
import Link from "next/link";

const Cta = () => {
  return (
    <div>
      <div className="bg-neutral-950 sm:hidden flex flex-col justify-center items-center gap-8 py-10">
        <p className="text-white text-center">
          By choosing us, you're selecting more than just a service. You
          experience our unique blend of technical expertise, personalized
          support, and unwavering commitment to excellence.
        </p>
        <Link
          href="/contact"
          className="w-[50%] rounded-lg p-4 bg-sky-400 text-white text-center m-auto button relative"
        >
          Send us a message today!
        </Link>
      </div>
    </div>
  );
};

export default Cta;
