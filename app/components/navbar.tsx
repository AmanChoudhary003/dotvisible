"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = ["About us", "Solution", "Our work", "Contact Us"];

export default function Navbar({navLinks= links}) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="h-fit  w-full bg-black px-5 absolute top-0 left-0 z-100 rounded-b-xl">
      <div className="w-full py-2 flex justify-between items-center ">
        <div className="w-20 h-10 brandlogo relative">
          <Link href={`/`} className="">
            {" "}
            <Image
              className="w-20 h-10"
              width={80}
              height={40}
              src={`/images/brandlogowhite.svg`}
              alt="dotvisible_logo"
              loading="eager"
            />
          </Link>
        </div>
        <div>
          <div
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            id="nav-icon"
            className={`${isOpen ? "open" : ""}`}
          >
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
      <div
        className={`transition-all ease-in-out duration-500 
        ${isOpen ? "h-50 py-5" : "h-0"} overflow-hidden
        
        `}
      >
        {navLinks.map((link, index) => {
          return (
            <div key={index} className="w-25 h-10">
              <Link
                href={`#${link.replace(/\s+/g, "").toLowerCase()}`}
                className="py-1  text-xl text-white/60 hover:text-white hover:text-[1.3rem]  hover:border-b transition-all  "
              >
                {link}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
