import Image from "next/image";
import Link from "next/link";

const social = [
  {
    head: "Instagram",
    imgSrc: "instagram.png",
    link: "https://www.instagram.com/dot_visible?fqnt=MW1jZGdsZXV1M3hhYw%3D%3D",
  },
  {
    head: "Facebook",
    imgSrc: "facebook.png",
    link: "https://www.facebook.com/profile.php?id=61597058231439#",
  },

  {
    head: "Linkedin",
    imgSrc: "linkedin.png",
    link: "https://www.linkedin.com/company/dotvisible/home/",
  },

  {
    head: "Youtube",
    imgSrc: "youtube.png",
    link: "https://www.youtube.com/@DotVisibleLLP",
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
    <div className="w-full h-110 p-10  pb-2  bg-black border-t border-white text-white rounded-t-2xl relative">
      <div className="">
        <div className="flex justify-between items-center sm:items-end mb-7">
          <div className="w-30 md:w-80  h-20 md:h-20 relative ">
            <Image
              fill
              sizes="10vw"
              src={`/images/brandlogowhite.svg`}
              alt="dotvisible_logo"
            />
          </div>
          <Link href={`/contact`}>
            {" "}
            <div className="bg-(--color-highlight) w-fit h-fit text-[.7rem] sm:text-xl   py-2  px-5 rounded-2xl button">
              Contact Us
            </div>
          </Link>
        </div>
        <div className="sm:flex justify-between ">
          <div className="h-fit">
            <p className="my-2 text-sm sm:text-xl">
              Your visibility extension partner
            </p>
            <p className="text-sm">⭐ 4.9 rating on Google</p>
            <div className="absolute sm:static bottom-5 left-5  w-fit h-fit flex my-5 ">
              {social.map((x, index) => {
                return (
                  <Link
                    key={index}
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`${x.link}`}
                    className="ml-2"
                  >
                    <div className="w-10 h-10  flex justify-center items-center hover:bg-(--color-highlight) rounded-2xl">
                      <Image
                        height={100}
                        width={100}
                        src={`/images/${x.imgSrc}`}
                        alt={`dotivisible_${x.head}_logo`}
                        className="w-7 h-7"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex justify-between my-5 sm:my-0 text-[.7rem] md:text-sm lg:text-lg">
            <div className="sm:mr-10">
              <p className="text-(--color-highlight) font-medium ">
                Our Services
              </p>
              <div className="">
                {services.map((x, index) => {
                  return (
                    <Link key={index} href={`#`} className="">
                      <p className="my-1 hover:border-b hover:border-b-(--color-highlight)">
                        {" "}
                        {x.head}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="">
              <p className="text-(--color-highlight) font-medium  mb-1">
                Contact
              </p>
              <p>+91-73558 90917</p>
              <p>info@dotivisible.in</p>
              <p className="my-2">working pan India</p>
            </div>
          </div>
        </div>
      </div>
      <div className=" absolute bottom-2 left-0 w-full text-white border-t-2 border-gray-800 ">
        <p className="text-[.6rem] mt-2 text-center">
          Designed & developed by{" "}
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
