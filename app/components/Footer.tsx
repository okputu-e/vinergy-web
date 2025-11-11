import Link from "next/link";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer>
      <section className="container mx-auto text-black mt-10 mb-5">
        <section className="w-full flex flex-col-reverse md:flex-row md:justify-between mb-5 px-8 py-4 gap-5">
          <section className="w-full">
            <Link href={"/"}>
              <Image
                src="/vinergy-logo.png"
                alt="vinergy logo"
                width={180}
                height={63}
                priority
                className="w-auto h-auto"
              />
            </Link>
            <section className="flex justify-center gap-10 mt-5 ">
              <Link href="/">
                <FaFacebook />
              </Link>
              <Link href="/">
                <FaInstagram />
              </Link>
              <Link href="/">
                <FaLinkedin />
              </Link>
            </section>
          </section>
          <section className="w-full">
            <h4 className="font-mono text-lg text-secondary-blue font-bold mb-2.5">
              Learn
            </h4>
            <ul>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  About
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  Culture
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  Team
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  FAQ
                </Link>
              </li>
            </ul>
          </section>
          <section className="w-full">
            <h4 className="font-mono text-lg text-secondary-blue font-bold mb-2.5">
              Expore
            </h4>
            <ul>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  Service
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  Sectors
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary-red">
                  Contact
                </Link>
              </li>
            </ul>
          </section>
          <section className="w-full">
            <h4 className="font-mono text-lg text-secondary-blue font-bold mb-2.5">
              Get in touch
            </h4>
            <Link
              href="mailto:reachvinergyconsultltd@gmail.com"
              className="flex items-center gap-2"
            >
              <FaEnvelope />
              reachvinergyconsultltd@gmail.com
            </Link>
            <Link
              href="tel:+234 (0) 802 852 1818"
              className="flex items-center gap-2"
            >
              <FaPhone />
              +234 (0) 802 852 1818
            </Link>

            <address className="flex items-start gap-2">
              <FaLocationDot />
              <span>
                58 Baruwa Street,
                <br />
                Agboju Amuwo,
                <br />
                Lagos State,
                <br /> Nigeria.
              </span>
            </address>
          </section>
        </section>
        <section className="flex items-center justify-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Vinergy Consult Limited All rights
            reserved.
          </p>
        </section>
      </section>
    </footer>
  );
}
