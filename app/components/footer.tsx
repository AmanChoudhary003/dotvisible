import Image from "next/image";
import Link from "next/link";

const social = [
  {
    head: "instagram",
    imgSrc: "instalogo.svg",
    link: "",
  },
  {
    head: "facebook",
    imgSrc: "facebooklogo.svg",
    link: "",
  },

  {
    head: "linkedin",
    imgSrc: "linkedinlogo.svg",
    link: "",
  },
];

const services = [
  {
    head: "Cinema Ads",
    link: "",
  },
  {
    head: "Airport Ads",
    link: "",
  },
  {
    head: "Digital Marketing",
    link: "",
  },
  {
    head: "Print Media Ads",
    link: "",
  },
  {
    head: "Media Strategy",
    link: "",
  },
];
export default function Footer() {
  return (
    <div className="w-full h-fit p-10 pb-2  bg-black text-white rounded-t-2xl relative">
      <div className="h-fit">
        <div className="flex items-center justify-between mb-7">
          <div className="w-30 h-10 relative">
            <Image
              fill
              sizes="50vw"
              src={`/images/brandlogowhite.svg`}
              alt="dotvisible_logo"
            />
          </div>
          <div className="bg-(--color-highlight) w-fit h-fit py-2  px-5 rounded-2xl button">
            Contact Us
          </div>
        </div>
        <p className="my-2">Your visibility extension partner</p>
        <p>⭐ 4.9 rating on Google</p>
        <div className="absolute sm:static bottom-14 left-5  w-fit h-fit flex ">
          {social.map((x, index) => {
            return (
              <Link key={index} href={`${x.link}`} className="ml-2">
                <div className="w-10 h-10 relative ">
                  <Image
                    fill
                    sizes="10vw"
                    src={`/images/${x.imgSrc}`}
                    alt={`dotivisible_${x.head}_logo`}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="flex justify-between my-5">
        <div>
          <p className="text-(--color-highlight) font-medium text-xl">
            Our Services
          </p>
          <div className="text-sm">
            {services.map((x, index) => {
              return (
                <Link key={index} href={`#`} className="">
                  <p className="my-1"> {x.head}</p>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="text-sm">
          <p className="text-(--color-highlight) font-medium text-xl mb-1">
            Contact
          </p>
          <p>+91-73558 90917</p>
          <p>info@dotivisible.in</p>
          <p className="my-2">working pan India</p>
        </div>
      </div>

      <div className="mt-20 border-t-2 ">
        <p className="text-[.6rem] mt-2 text-center">
          Designed & developed by
          <Link
            href="https://www.aashidesignz.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            aashidesignz
          </Link>
        </p>
      </div>
    </div>
  );
}
