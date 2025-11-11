"use client";
import { images } from "@/app/const/images";
import HorizontalSlider from "./sliders/HorizontalSlider";
import MasonrySlider from "./sliders/MasonrySlider";

export default function HeroSlider() {
  return (
    <section className="w-full md:py-6 pt-4 relative">
      <HorizontalSlider />
      <MasonrySlider images={images} />
    </section>
  );
}
