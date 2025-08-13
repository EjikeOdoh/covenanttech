import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";

import { MdDarkMode, MdOutlineLightMode } from "react-icons/md";

export default function Toggle({ textColor }) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return null;
  }
  return (
    <div className={`grid items-center justify-center p-2`}>
      <button
        onClick={() => {
          if (theme === "light") {
            return setTheme("dark");
          }
          return setTheme("light");
        }}
        type="button"
      >
        {theme === "light" ? (
          <MdOutlineLightMode size={30} className="text-sky-400" />
        ) : (
          <MdDarkMode size={30} className="text-sky-400" />
        )}
      </button>
      <span
        style={{ color: textColor, fontSize: "10px" }}
        className="text-white font-bold"
      >
        Toggle
      </span>
    </div>
  );
}
