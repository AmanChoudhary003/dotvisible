"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import SwiperCards from "./components/swipercards";
import FlexCarousel from "./components/flexcarousel";
import FlexAccordian from "./components/flexAccordian";
import YoutubeVid from "./components/youtubevid";

import { gsap, SplitText, useGSAP } from "@/lib/gsap";

// flexcarousel content
const flexCarouselContent = [
  {
    src: "/images/flexcarousel/dhsfjklsdfads.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/fhjsdklfkadsf.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/fsdfadsfasdfdasfaedfa.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/fsdfdshfghgf.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/gdfgfdgdsfgdsf.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/gfdgdfgdfgdfg.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/hgfhdfghfghhd.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/hgfhfghfghdfg.jpg",
    alt: "",
    title: "",
  },
  {
    src: "/images/flexcarousel/kldfhsdjklfkadls.jpg",
    alt: "",
    title: "",
  },
];

const services = [
  {
    id: "cinema",
    heading: "Cinema Advertising",
    subHeading: "Reach Local Families",
    subHeading2: "IN THE MIDDLE OF THE MOVIE MAGIC.",
    para: "Choose cinema chains, screens and locations, including PVR INOX and Cinepolis. Put your brand on the big screen and capture audience attention.",
    imgSrc: "sev1.png",
    backgroundImg: "fgdfa.png",
  },

  {
    id: "airport",
    heading: "Airport Ads",
    subHeading: "Connect with Premium Customers",
    subHeading2: "WHERE EVERY JOURNEY BEGINS.",
    para: "Choose airports, terminals and premium advertising spaces across India. Reach travellers and decision-makers where journeys begin.",
    imgSrc: "sev2.png",
    backgroundImg: "gflkdjfasd.png",
  },

  {
    id: "digital",
    heading: "Digital Marketing",
    subHeading: "Get More Customers",
    subHeading2: " ON EVERY SCROLL.",
    para: "Choose the platforms your audience uses, from Instagram and Google to Facebook and YouTube. Build visibility, engagement and enquiries.",
    imgSrc: "sev3.png",
    backgroundImg: "fdshlkasdf.png",
  },

  {
    id: "outdoor",
    heading: "Outdoor Advertising",
    subHeading: "Make Your Brand Popular in the City",
    subHeading2: " ALL OVER THE CITY.",
    para: "Choose cities and high-traffic locations, from highways to metro stations. Keep your brand visible where people live, work and commute.",
    imgSrc: "sev4.png",
    backgroundImg: "fdklfjhasdfkas.png",
  },
  {
    id: "print",
    heading: "Print Media",
    subHeading: "Build Customer Trust",
    subHeading2: " IN EVERY MORNING READ.",
    para: "Choose newspapers, publications and regional editions across India. Put your brand in readers' hands through trusted print platforms.",
    imgSrc: "sev5.png",
    backgroundImg: "dlfhdslkfasdf.png",
  },
];

const videoId = "JaJySkBZ2Rg";

export default function Home() {
  const headContainerRef = useRef<HTMLDivElement>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isServiceOpen, setServiceOpen] = useState<string>("");

  const showService = (id: any) => {
    setServiceOpen((prevId) => (prevId === id ? null : id));
  };
  const activeService = services.find((s) => s.id === isServiceOpen);

  // gsaP
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".split_line",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
        },
      );
    },
    { scope: headContainerRef },
  );

  return (
    <div className="">
      <div className="min-h-screen  w-full py-10 homeBanner flex justify-center items-center relative">
        <Image
          className="z-0"
          fill
          src={`/images/lafhsdalfhsdfhasdflsf.jpg`}
          alt="dotvisible_herobanner_img"
          loading="eager"
        />
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/dsfhdasfhslhfasd.jpeg"
          aria-hidden="true"
        >
          {/* <source src="/mobilebg.webm" type="video/webm" /> */}
          <source src="/videos/mobilebg.mp4" type="video/mp4" />
        </video>

        {/* Static fallback for users who prefer reduced motion */}
        <img
          src="/images/lafhsdalfhsdfhasdflsf.jpg"
          alt=""
          aria-hidden="true"
          className="hidden h-full w-full object-cover motion-reduce:block motion-reduce:absolute motion-reduce:inset-0"
        />

        <div className="w-full h-full bg-black/70 top-0 left-0 absolute z-10 "></div>

        <div
          ref={headContainerRef}
          className=" homeBannerPara relative text-(--color-primary) z-30 text-center"
        >
          <p className="split_line opacity-0 text-(--color-highlight) font-medium  ">
            BEYOND THE ORDINARY
          </p>
          <p className="split_line opacity-0 text-4xl sm:text-8xl font-bold my-5">
            Your brand deserves <br /> to be seen.
          </p>
          <p className="split_line  p-2 opacity-0 w-full md:w-200 text-center justify-self-center text-sm  sm:text-lg">
            We bring brands into focus through powerful creative, strategic{" "}
            thinking and experiences that make people stop, notice and remember.
          </p>
          <div className="flex justify-center items-center my-5">
            <div className="split_line">
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="glassEffect button ml-2 bg-(--color-highlight)/60  backdrop-blur-3xl relative text-white  h-10 px-5 py-2 rounded-4xl hover:border-b border-white"
              >
                <p className=" font-medium">How it works?</p>
              </button>
            </div>
            <div className="">
              <div className="split_line">
                <Link href={`/contact`}>
                  {" "}
                  <div className="button ml-2 glassEffect relative text-white h-10 px-5 py-2 rounded-4xl hover:border-b border-white">
                    <p>Know More</p>
                  </div>
                </Link>
              </div>
            </div>
            <YoutubeVid
              videoId={videoId}
              isOpen={isVideoOpen}
              onClose={() => setIsVideoOpen(false)}
            />
          </div>
        </div>
      </div>
      <div id="about" className="min-h-180 p-10 py-20 md:px-20 lg:px-50">
        <div className="mb-10 flex justify-between ">
          <p className="hidden md:block">Out of the ordinary. Into focus.</p>
          <p>01 — Our perspective</p>
        </div>
        <div className="sm:flex  justify-between my-10">
          <p className=" sm:w-[45%] mb-5 sm:mb-0   text-4xl  lg:text-5xl font-medium">
            Visibility is not just about being <i>seen</i>. It's about being{" "}
            <span className="text-(--color-highlight) ">remembered.</span>
          </p>
          <div className="sm:w-[40%] self-baseline-last">
            <p className="sm:text-2xl">
              Every brand has a story. We help bring it to life through
              creative, digital and real-world experiences that connect
              businesses with people.
            </p>
            <p className="text-xl font-bold mt-2">
              A CLEAR VISION. A LASTING IMPACT.
            </p>
          </div>
        </div>

        <SwiperCards />
      </div>
      <div className="pb-10 mb-10">
        <div className="lg:px-50  md:px-20 px-10">
          <p className="mb-10">02 — The Problem</p>
          <p className="text-2xl lg:text-6xl font-medium ">
            Your customers <br /> are everywhere.{" "}
          </p>
        </div>

        <div className="-mt-10 lg:-mt-20 w-full h-50 md:h-100 lg:h-150">
          <FlexCarousel
            items={flexCarouselContent}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            // focusOnClick
            captions={false}
            fit="natural"
            radius={0}
            lensWidth={0.74}
            lensHeight={1.18}
            tilt={62}
            roundness={1}
            bend={0.34}
            reach={0.38}
            curl="twist"
            dispersion={0.45}
            liquid={0}
            followCursor={false}
            autoplay={true}
            interval={3}
            // captureWheel
          />
        </div>
        <div className="-mt-10 text-2xl lg:text-4xl lg:px-50  px-10 text-end">
          Is your{" "}
          <span className="text-(--color-highlight) text-4xl lg:text-6xl">
            BRAND?
          </span>
        </div>
      </div>
      <div id="ourwork" className="lg:px-50 md:px-20  px-10 pb-10">
        <div className="sm:flex md:flex-row-reverse justify-between">
          <p className="mb-10">03 — The solution</p>
          <p className="text-2xl md:text-4xl lg:text-6xl">
            <span className="text-(--color-highlight) ">Everywhere</span> your{" "}
            <br /> brand needs to be
          </p>
        </div>
        <div className="lg:h-160 my-10 lg:overflow-hidden">
          <FlexAccordian />
        </div>
        <p className="text-xl md:text-4xl lg:text-6xl  font-medium text-end my-10">
          We plan it, create it, put it out <br /> there and{" "}
          <span className="text-(--color-highlight) ">grow</span> your your
          brand.
        </p>
      </div>
      {/* <div className="my-10 relative">
        <div className="flex h-100 md:min-h-190 w-full items-center justify-center  flex-wrap rounded-2xl bg-black p-6">
          <p
            style={{
              backgroundImage: `url("/images/a4342dd266f5a42a174f9871d95ffecc94471925.png")`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
            className="w-full bg-cover bg-center text-transparent font-black uppercase tracking-tight text-4xl sm:text-8xl text-center select-none"
          >
            DON'T JUST BE IN THE MARKET. <br />
            BE IMPOSSIBLE TO MISS.
          </p>
          <p className="w-full text-(--color-highlight) text-center">WITH</p>
          <Image
            className="w-170 md:h-70"
            height={100}
            width={200}
            src={`/images/brandlogowhite.svg`}
            alt="dotvisible_brand_logo_white"
          />
        </div>
      </div>{" "} */}
      <div className=" relative overflow-hidden">
        <div className="flex h-fit md:min-h-190 w-full items-center justify-center  flex-wrap  bg-black p-6">
          <div className="relative overflow-hidden">
            <video
              src="/videos/dfasdfsdafdsfgghfs.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-64 w-full object-cover sm:h-96"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black  mix-blend-darken ">
              <p className="select-none text-center text-4xl font-black uppercase tracking-tight text-white sm:text-6xl">
                DON&apos;T JUST BE IN THE MARKET. <br />
                BE IMPOSSIBLE TO MISS.
              </p>
            </div>
          </div>
          <p className="w-full text-(--color-highlight) md:text-4xl text-center mb-10 mb:m-0">
            WITH
          </p>
          <Image
            className=" lg:w-150 lg:h-fit"
            height={600}
            width={400}
            src={`/images/brandlogowhite.svg`}
            alt="dotvisible_brand_logo_white"
            loading="eager"
          />
        </div>
      </div>{" "}
      <div
        id="solution"
        className={`${activeService ? "min-h-screen" : " h-fit"} lg:px-50  px-10  py-20 -mb-5 relative`}
      >
        <div className="w-full h-fit  relative z-50 mb-10">
          <p className="text-2xl text-center text-(--color-highlight)">
            Let’s see where we can place
          </p>
          <p className="text-6xl md:text-8xl font-bold text-center">
            YOUR BRAND
          </p>
        </div>
        <div className="w-full ">
          <div className="flex items-center justify-center flex-wrap relative z-0 lg:mt-0">
            {services.map((service) => (
              <div
                key={service.id}
                role="button"
                tabIndex={0}
                onClick={() => showService(service.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    showService(service.id);
                }}
                className="w-45 sm:w-55 h-60 sm:h-70 p-2 rounded-2xl button relative cursor-pointer"
              >
                <div className="w-full h-full mb-5 p-5 flex items-end relative overflow-hidden rounded-xl">
                  <div className="flex justify-between relative z-30 w-full">
                    <div className="sm:w-[95%] h-25 text-white">
                      <p className="text-md font-medium">{service.heading}</p>
                      <p className="text-[.8rem]">{service.subHeading}</p>
                    </div>
                    <div className="w-7 h-7 ml-4 p-2 bg-black rounded-full relative hidden sm:block">
                      <Image
                        fill
                        src="/images/fdskafhasdflkasdhfs.svg"
                        alt="arrow_left"
                      />
                    </div>
                  </div>
                  <Image
                    fill
                    sizes="50vw"
                    src={`/images/service/${service.imgSrc}`}
                    alt={`dotvisible_serviceImg-${service.heading}`}
                    className="-z-10 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-full bg-black mask-linear-to-b mask-t-to-100% z-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
        {activeService && (
          <div className="w-full h-full absolute top-0 left-0 inset-0 backdrop-blur-[28px] bg-black/50 z-30" />
        )}
        {activeService && (
          <div
            onClick={() => showService(null)}
            className="absolute inset-0 z-50 flex items-center justify-center p-4 sm:p-10 "
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 py-5 pb-10 bg-black text-white w-full max-w-5xl max-h-[90vh] overflow-y-auto border-(--color-primary) border-5 rounded-2xl"
            >
              <Image
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                src={`/images/service/${activeService.imgSrc}`}
                alt={`dotvisible_serviceImg-${activeService.heading}`}
                className="-z-20 object-cover rounded-2xl"
              />
              <div className="w-full pr-5 flex justify-between items-center mb-12 pl-6 sm:pl-10">
                <Image
                  width={100}
                  height={100}
                  src="/images/brandlogowhite.svg"
                  alt="dotvisible_logo_white"
                  className="w-30 md:w-50"
                />
                <button
                  type="button"
                  aria-label="Close service"
                  onClick={() => showService(null)}
                  className="button w-7 h-7 rounded-full flex justify-center items-center relative cursor-pointer"
                >
                  <span className="w-7 h-1 bg-(--color-highlight) absolute rotate-45 rounded-2xl" />
                  <span className="w-7 h-1 bg-(--color-highlight) absolute -rotate-45 rounded-2xl" />
                </button>
              </div>

              <div className="px-6 sm:px-10">
                <div className="rainbow-box bg-black! w-fit h-fit sm:h-12 px-5 py-2 mb-5">
                  <h2 className="text-lg font-medium">
                    {activeService.heading}
                  </h2>
                </div>
                <p className="text-4xl md:text-6xl font-medium mt-5">
                  YOUR BRAND
                </p>
                <p className="font-bold text-xl md:text-5xl mb-5 leading-relaxed inline-block bg-linear-to-r from-[#FFBC5A] via-[#E8540F] to-[#B32A05] bg-clip-text text-transparent">
                  {activeService.subHeading2}
                </p>
                <p className="text-sm sm:text-lg">{activeService.para}</p>
                <div className="w-fit mt-5">
                  <Link href="/contact">
                    <div className="button glassEffect relative text-white h-10 px-5 py-2 rounded-2xl hover:border-b border-white">
                      <p>Know More</p>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="w-full h-full bg-black/80 absolute inset-0 -z-10 rounded-2xl" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
