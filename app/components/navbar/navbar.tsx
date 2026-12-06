"use client";

import Image from "next/image";
import Link from "next/link";

const links = ["About us", "Solution", "Our work", "Contact Us"];

export default function Navbar() {
  return (
    <nav className="w-full h-20 mt-5 absolute z-100">
      <div className="w-full px-20 flex justify-between items-center ">
        <div className="w-40 h-10 brandlogo relative">
          <Link href={`/`}>
            {" "}
            <Image
              fill
              src={`/images/brandlogowhite.svg`}
              alt="dotvisible_logo"
            />
          </Link>
        </div>
        <div className="glassEffect w-fit px-20  py-3 flex  items-center justify-center rounded-4xl">
          {links.map((link, index) => {
            return (
              <div
                key={index}
                className="w-25 h-10 py-2  flex items-center justify-center  mx-3"
              >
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

        <div className="">
          <div className="glassEffect   w-40  px-5 py-3 flex  items-center justify-center rounded-4xl  text-xl text-white/60 hover:text-white hover:text-[1.3rem] hover:border-b transition-all ">
            <p className="clickable py-1  h-9 ">Contact Us</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
