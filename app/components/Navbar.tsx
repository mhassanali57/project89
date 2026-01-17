"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `px-4 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-green-600 text-white"
        : "text-white hover:bg-green-700"
    }`;

  return (
    <nav className="bg-green-900">
      <div className="container mx-auto flex justify-center md:justify-end gap-4 px-6 py-3">
        <Link href="/" className={linkClass("/")}>Home</Link>
        <Link href="/about" className={linkClass("/about")}>About</Link>
        <Link href="/contact" className={linkClass("/contact")}>Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
