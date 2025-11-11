import Link from "next/link";
import Image from "next/image";
import { sectors } from "@/app/const/sectors";
import SectionContainer from "./components/SectionContainer";
import Hero from "./components/Hero";

export default function Home() {
  const coreSectors = sectors.map((sector) => (
    <section
      key={sector.id}
      className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:bg-gradient-to-b hover:from-primary-red hover:to-secondary-blue hover:text-white"
    >
      <>{sector.icon}</>
      <h3 className="text-lg font-bold">{sector.title}</h3>
      <p>{sector.description}</p>
    </section>
  ));

  return (
    <>
      {/* hero */}
      <Hero />

      {/* about */}
      <SectionContainer>
        <h2 className="font-mono md:text-4xl text-3xl md:text-left text-center text-secondary-blue font-bold">
          About Us
        </h2>
        <section>
          <section className="grid md:grid-cols-2 grid-cols-1 gap-5 md:items-center mt-8">
            <Image
              src="/vinergy.svg"
              alt="Adding the pieces of the puzzle"
              width={600}
              height={400}
              className="rounded-2xl"
            />
            <p className="hidden md:block my-5 text-2xl md:leading-10">
              At Vinergy Consult Limited, we deliver innovative, end-to-end
              consulting solutions across diverse sectors — from Oil & Gas and
              Agriculture to ICT, Real Estate, and more. We bring every puzzle
              piece together, partnering with individuals and organizations to
              drive growth, efficiency, and lasting impact.
            </p>
            <p className="block md:hidden text-xl mt-3 mb-6">
              At Vinergy Consult Limited, we bring every puzzle piece together,
              partnering with individuals and organizations to drive growth,
              efficiency, and lasting impact.
            </p>
          </section>

          <section className="flex gap-4 md:justify-end">
            <Link
              href={"/about"}
              className="px-6 py-3 border-1 rounded-full border-secondary-blue hover:border-primary-red hover:bg-primary-red text-secondary-blue hover:text-white"
            >
              Read More
            </Link>
          </section>
        </section>
      </SectionContainer>

      {/* sectors */}
      <SectionContainer>
        <h2 className="font-mono md:text-4xl text-3xl text-secondary-blue font-bold mb-6">
          Our Sectors
        </h2>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-6">
          {coreSectors}
        </section>
        <section className="flex gap-4 md:justify-end">
          <Link
            href={"/services"}
            className="px-6 py-3 border-1 rounded-full border-secondary-blue hover:border-primary-red hover:bg-primary-red text-secondary-blue hover:text-white"
          >
            Read More
          </Link>
        </section>
      </SectionContainer>
    </>
  );
}
