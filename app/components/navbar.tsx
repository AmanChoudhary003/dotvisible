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
    <header className="fixed top-7 left-0 w-full h-fit  px-5 z-100 flex items-center justify-center">
      <div className="w-full">
        {/* desktop navbar */}
        <div className="flex justify-center items-center">
          <div className="glassEffect bg-(--color-highlight)/40 backdrop-blur-3xl w-fit  px-2 md:px-20  hidden md:flex justify-center items-center rounded-full border-b border-white  ">
            {navLinks.slice(0, 2).map((x) => (
              <Link
                key={x.link}
                href={x.link}
                onClick={() => setIsOpen(false)}
                className="w-fit py-1 text-md text-white transition-all hover:border-b hover:text-white mx-5"
              >
                {x.head}
              </Link>
            ))}
            <Link
              href="/"
              className=" relative block h-10 w-20 shrink-0 lg:h-10 lg:w-26 my-2 mx-5"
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
            {navLinks.slice(2).map((x) => (
              <Link
                key={x.link}
                href={x.link}
                onClick={() => setIsOpen(false)}
                className="w-fit py-1 text-md text-white transition-all hover:border-b hover:text-white mx-5"
              >
                {x.head}
              </Link>
            ))}
          </div>
        </div>

        {/* mobile version */}
        <div className="w-full ">
          <div className="md:hidden  bg-(--color-highlight)/40 backdrop-blur-3xl px-4 py-2 w-full h-fit relative z-100 rounded-full ">
            <div className="flex justify-between items-center">
              <Link
                href="/"
                className=" relative block h-10 w-20 shrink-0 lg:h-10 lg:w-26 "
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
              {/* hamburgerbutton */}
              <div className=" relative bg-white/50 p-1 flex items-center justify-end lg:hidden  rounded-full">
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
          </div>
          {/* mobile navLinks */}
          <div
            className={`overflow-hidden bg-(--color-highlight)/40 backdrop-blur-3xl  mt-5 transition-all duration-500 ease-in-out md:hidden rounded-4xl ${
              isOpen ? "max-h-50 p-5  border-b border-white" : "max-h-0 p-0"
            }`}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((x) => (
                <Link
                  key={x.link}
                  href={x.link}
                  onClick={() => setIsOpen(false)}
                  className="w-fit py-1 text-md text-white transition-all hover:border-b hover:text-white"
                >
                  {x.head}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
