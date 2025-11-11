import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header>
      <nav className="flex flex-col md:flex-row justify-between items-center px-8 py-4">
        <Link href={"/"}>
          <section>
            <Image
              src="/vinergy-logo.png"
              alt="vinergy logo"
              width={180}
              height={63}
              priority
              className="w-auto h-auto"
            />
          </section>
        </Link>

        <ul className="flex gap-5">
          <li className="uppercase md:text-xl text-lg">
            <Link
              href={"/about"}
              className="hover:text-primary-red text-secondary-blue font-bold"
            >
              About
            </Link>
          </li>
          <li className="uppercase md:text-xl text-lg">
            <Link
              href={"/services"}
              className="hover:text-primary-red text-secondary-blue font-bold"
            >
              Services
            </Link>
          </li>
          <li className="uppercase md:text-xl text-lg">
            <Link
              href={"/contact"}
              className="hover:text-primary-red text-secondary-blue font-bold"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
