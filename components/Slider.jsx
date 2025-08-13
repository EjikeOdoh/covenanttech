import React, { useEffect, useState, useCallback } from "react";
import { slides } from "./pictures";
import Image from "next/image";
import { BiSkipNextCircle, BiSkipPreviousCircle } from "react-icons/bi";

const Slider = ({ data = slides }) => {
  const [current, setCurrent] = useState(0);
  const length = data.length;

  const nextSlide = useCallback(() => {
    setCurrent(prev => (prev === length - 1 ? 0 : prev + 1));
  }, [length]);

  const prevSlide = useCallback(() => {
    setCurrent(prev => (prev === 0 ? length - 1 : prev - 1));
  }, [length]);

  useEffect(() => {
    if (length <= 1) return;
    const timer = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timer);
  }, [current, length, nextSlide]);

  if (!length) return <div>No slides to show</div>;

  return (
    <div className="w-full flex flex-col justify-center items-center p-4 relative" 
         role="region" 
         aria-label="Image slider">
      <div className="flex justify-between items-center w-full p-4">
        <p className="font-semibold">Gallery</p>
        {length > 1 && (
          <div className="flex gap-2 items-center">
            <BiSkipPreviousCircle
              onClick={prevSlide}
              size={50}
              className="cursor-pointer hover:scale-150 text-sky-400"
              aria-label="Previous image"
            />
            <BiSkipNextCircle
              onClick={nextSlide}
              size={50}
              className="cursor-pointer hover:scale-150 text-sky-400"
              aria-label="Next image"
            />
          </div>
        )}
      </div>

      <div className="opacity-[1] ease-in duration-1000 max-w-[600px] w-full">
        <p className="text-xs font-bold">{data[current].alt}</p>
        <div className="relative h-[300px] w-full">
          <Image
            src={data[current].image}
            alt={data[current].alt}
            fill
            className="object-cover"
            priority={current === 0}
          />
        </div>
      </div>
    </div>
  );
};

export default Slider;
