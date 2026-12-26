"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  {
    head: "About",
    link: "/#about",
  },
  {
    head: "Solution",
    link: "/#solution",
  },
  {
    head: "Our Work",
    link: "/#ourwork",
  },
  {
    head: "Contact ",
    link: "/contact",
  },
];

export default function Navbar({ navLinks = links }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`fixed  top-0 left-0 z-100 h-fit w-full transition-all ease-in-out duration-300  lg:bg-transparent! rounded-b-xl   px-5 lg:border-none 
        ${isOpen ? "backdrop-blur-3xl bg-(--color-highlight)/50" : "bg-transparent!"}
        `}
    >
      <div className="flex w-full items-center justify-between py-2 lg:grid lg:grid-cols-3">
        {/* Left: Logo */}
        <Link
          href="/"
          className=" relative block h-15 w-30 shrink-0 lg:h-20 lg:w-40"
        >
          <Image
            className="h-full w-full object-contain"
            width={160}
            height={80}
            src="/images/brandlogowhite.svg"
            alt="dotvisible_logo"
            loading="eager"
          />
        </Link>

        {/* Center: Desktop Nav */}
        <nav
          aria-label="Primary"
          className="backdrop-blur-3xl relative bg-(--color-highlight)/40! opacity-100 border-b-[.1rem] border-t border-white  hidden items-center justify-center gap-6 rounded-4xl px-20 py-3 lg:flex lg:justify-self-center"
        >
          {navLinks.map((x) => (
            <Link
              key={x.link}
              href={x.link}
              className="whitespace-nowrap py-1 text-xl text-white/60 transition-all hover:border-b hover:text-white"
            >
              {x.head}
            </Link>
          ))}
        </nav>

        {/* Right: Mobile Toggle (empty slot on desktop comes free from grid) */}
        <div className="glassEffect relative p-2 flex items-center justify-end lg:hidden  rounded-2xl">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((prev) => !prev)}
            id="nav-icon"
            className={` ${isOpen ? "open" : ""}`}
          >
            <span />
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden  transition-all duration-500 ease-in-out lg:hidden ${
          isOpen ? "max-h-64 py-5" : "max-h-0 py-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((x) => (
            <Link
              key={x.link}
              href={x.link}
              onClick={() => setIsOpen(false)}
              className="w-fit py-1 text-xl text-white/60 transition-all hover:border-b hover:text-white"
            >
              {x.head}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
