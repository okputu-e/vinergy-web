import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { images } from "@/app/const/images";

export default function HorizontalSlider() {
  const [current, setCurrent] = useState(0);

  // 📱 Auto-fade slider for mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      {/* 📱 Mobile: Fade Slider */}
      <div className="block md:hidden relative w-full h-64 overflow-hidden rounded-lg">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.img}
              alt={image.title}
              width={1200}
              height={800}
              className="w-full h-full object-cover"
              priority={index === 0}
            />
          </div>
        ))}

        {/* <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                current === index ? "bg-valencia" : "bg-gray-400/70"
              }`}
            />
          ))}
        </div> */}
      </div>
    </>
  );
}
