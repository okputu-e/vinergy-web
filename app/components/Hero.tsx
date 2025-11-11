import Link from "next/link";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <main className="">
      <section className="container m-auto">
        <section className="px-6 py-4 md:grid md:grid-cols-2 md:gap-2 md:items-center md:w-full">
          {/* Hero content */}
          <section className="md:w-full">
            <h1 className="font-mono md:text-5xl text-3xl md:text-left text-center text-secondary-blue font-bold">
              One Vision.
              <br />
              Many Industries.
              <br />
              Endless Impact.
            </h1>
            {/* Hero Mobile Slides */}
            <section className="md:hidden">
              <HeroSlider />
            </section>
            <p className="my-5 md:text-2xl text-xl">
              We power progress across Oil & Gas, Manufacturing, ICT, Real
              Estate, and beyond — connecting expertise with opportunity to
              drive innovation and sustainable growth.
            </p>
            <section className="flex gap-4">
              <Link
                href={"/services"}
                className="px-6 py-3 border-1 rounded-full border-secondary-blue hover:border-primary-red hover:bg-primary-red text-secondary-blue hover:text-white"
              >
                Discover Vinergy
              </Link>
            </section>
          </section>
          {/* Hero Desktop Slides */}
          <section className="hidden md:block md:w-full">
            <HeroSlider />
          </section>
        </section>
      </section>
    </main>
  );
}
