import React, { useEffect, useState, useRef } from "react";

const Counter = ({ value, label }) => {
  const endValue = Math.max(0, parseInt(value) || 0);
  const duration = 3000;
  const startTime = useRef(null);
  const [count, setCount] = useState(0);
  const requestRef = useRef();

  const animate = (timestamp) => {
    if (!startTime.current) startTime.current = timestamp;
    const elapsed = timestamp - startTime.current;
    const progress = Math.min(elapsed / duration, 1);
    setCount(Math.floor(progress * endValue));

    if (progress < 1) {
      requestRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [endValue]); // Reset if value prop changes

  return (
    <article className="flex flex-col gap-1 justify-center items-center p-4 border-sky-400 rounded-lg bg-sky-400 text-white dark:bg-gray-900 dark:text-sky-400 ease-in duration-300">
      <span className="text-7xl heading">{count}+</span>
      <p className="text-xs font-bold">{label}</p>
    </article>
  );
};

export default Counter
