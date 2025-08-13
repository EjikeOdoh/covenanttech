import React from "react";

const Header = ({ label }) => {
  return (
    <div className="h-[400px] bg-black flex justify-center items-center">
      <p className="text-white dark:text-sky-400 font-bold w-fit text-4xl sm:text-6xl text-center">{label}</p>
    </div>
  );
};

export default Header;
