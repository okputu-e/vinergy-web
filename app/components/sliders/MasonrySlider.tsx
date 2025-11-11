import { useEffect, useRef } from "react";
import { Images } from "@/app/types";
import Image from "next/image";

export default function MasonrySlider({ images }: { images: Images[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const scrollPos = useRef(0);

  // 💻 Vertical auto scroll for desktop
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollHeight = scrollContainer.scrollHeight;
    const visibleHeight = scrollContainer.clientHeight;
    const speed = 0.6; // pixels per frame — slow & elegant

    const autoScroll = () => {
      scrollPos.current += speed;
      if (scrollPos.current >= scrollHeight - visibleHeight)
        scrollPos.current = 0;
      scrollContainer.scrollTo({ top: scrollPos.current });
      rafRef.current = requestAnimationFrame(autoScroll);
    };

    rafRef.current = requestAnimationFrame(autoScroll);

    // Pause on hover
    const pause = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    const resume = () => {
      rafRef.current = requestAnimationFrame(autoScroll);
    };

    scrollContainer.addEventListener("mouseenter", pause);
    scrollContainer.addEventListener("mouseleave", resume);

    return () => {
      scrollContainer.removeEventListener("mouseenter", pause);
      scrollContainer.removeEventListener("mouseleave", resume);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* 💻 Desktop: Vertical Auto Slider */}
      <div className="hidden md:block relative">
        {/* Fading gradients */}
        <div className="pointer-events-none absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-white/80 via-white/10 to-transparent z-10"></div>
        <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white/80 via-white/10 to-transparent z-10"></div>

        <div
          ref={scrollRef}
          className="grid grid-cols-3 gap-4 auto-rows-[150px] h-[400px] overflow-hidden rounded-2xl"
        >
          {images.concat(images).map((image, index) => (
            <div
              key={index}
              className={`rounded-xl overflow-hidden ${
                index % 4 === 0 ? "row-span-2" : ""
              }`}
            >
              <Image
                src={image.img}
                alt={image.title}
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
