"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import SwiperCards from "./components/swipercards";
import FlexCarousel from "./components/flexcarousel";
import FlexAccordian from "./components/flexAccordian";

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

//showcase images

const showcaseImg = [
  "1a75f47c17ed1b3e2b58c20d3287228a402358c4.png",

  "99aaf4c456e55148efe4a191d55e9371861991be.png",

  "5048117f3100fb8a0bb302470cc9b61dde68fae7.png",

  "810047969417078ec17c44eb65c93ea906ab2b91.png",

  "d764117b9301d462c581ccf262599c2fc4bb73f8.png",

  "e5c5ba6d7af558e370f98d304d34631d263e7c66.png",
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
export default function Home() {
  const headContainerRef = useRef<HTMLDivElement>(null);

  const [isServiceOpen, setServiceOpen] = useState<string>("");

  const showService = (id: any) => {
    setServiceOpen((prevId) => (prevId === id ? null : id));
  };

  useGSAP(
    () => {
      let split: SplitText | undefined;
      let cancelled = false;

      document.fonts.ready.then(() => {
        if (cancelled || !headContainerRef.current) return;

        // Split all text blocks marked with .fadeIn into lines
        split = SplitText.create(".fadeIn", {
          type: "lines",
          mask: "lines",
        });

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        // 1. Animate all split lines in sequence
        tl.from(split.lines, {
          yPercent: 100,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.1,
          clearProps: "transform",
        })
          // 2. Fade/lift the buttons in right after the last line starts settling
          .from(
            ".fadeIn-btn",
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.1,
              clearProps: "transform",
            },
            "-=0.35",
          );
      });

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    { scope: headContainerRef },
  );

  const activeService = services.find((s) => s.id === isServiceOpen);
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
        <div className="w-full h-full bg-black/70 top-0 left-0 absolute z-10 "></div>

        <div
          ref={headContainerRef}
          className=" homeBannerPara relative text-(--color-primary) z-30 text-center"
        >
          <p className="fadeIn text-(--color-highlight) font-medium  ">
            BEYOND THE ORDINARY
          </p>
          <p className="fadeIn text-4xl sm:text-8xl font-bold my-5">
            Your brand deserves <br /> to be seen.
          </p>
          <p className="fadeIn w-full md:w-200 text-center justify-self-center  text-sm  sm:text-lg">
            We bring brands into focus through powerful creative, strategic{" "}
            thinking and experiences that make people stop, notice and remember.
          </p>
          <div className="flex justify-center items-center my-5">
            <Link href={``} className="fadeIn-btn">
              <div className="button mr-2 glassEffect relative text-white h-10 px-5 py-2 rounded-2xl hover:border-b border-white">
                <p>How it works?</p>
              </div>
            </Link>
            <Link href={``} className="fadeIn-btn">
              <div className="button ml-2 glassEffect relative text-white h-10 px-5 py-2 rounded-2xl hover:border-b border-white">
                <p>Know More</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <div className="p-10">
        <div className="mb-5 flex justify-between">
          <p className="hidden md:block">Out of the ordinary. Into focus.</p>
          <p>01 — Our perspective</p>
        </div>
        <p className="mb-5 text-2xl font-medium">
          Visibility is not just about being <i>seen</i>. It's about being{" "}
          <span className="text-(--color-highlight) ">remembered.</span>
        </p>
        <div>
          <SwiperCards />
        </div>
      </div>
      <div className="pb-10">
        <div className="px-10">
          <p className="mb-5">02 — The Problem</p>
          <p className="text-2xl font-medium">
            Your customers <br /> are everywhere.{" "}
          </p>
        </div>

        <div className="-mt-10 w-full h-50 md:h-100">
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
        <div className="-mt-10 px-5 text-end">
          Is your{" "}
          <span className="text-(--color-highlight) text-4xl">BRAND?</span>
        </div>
      </div>
      <div className="px-10 pb-10">
        <div className="sm:flex md:flex-row-reverse justify-between">
          <p className="mb-5">03 — The solution</p>
          <p className="text-2xl md:text-6xl">
            <span className="text-(--color-highlight) ">Everywhere</span> your{" "}
            <br /> brand needs to be
          </p>
        </div>
        <div className="lg:h-160 my-5 lg:overflow-hidden">
          <FlexAccordian />
        </div>
        <p className="text-xl md:text-6xl  font-medium text-end">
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
      <div className="mb-10 relative">
        <div className="flex h-120 md:min-h-190 w-full items-center justify-center  flex-wrap  bg-black p-6">
          <div className="relative">
            <video
              src="/videos/dfasdfsdafdsfgghfs.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-64 w-full object-cover sm:h-96"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black mix-blend-darken">
              <p className="select-none text-center text-4xl font-black uppercase tracking-tight text-white sm:text-6xl">
                DON&apos;T JUST BE IN THE MARKET. <br />
                BE IMPOSSIBLE TO MISS.
              </p>
            </div>
          </div>
          <p className="w-full text-(--color-highlight) text-center">WITH</p>
          <Image
            className="w-170 md:h-70"
            height={100}
            width={200}
            src={`/images/brandlogowhite.svg`}
            alt="dotvisible_brand_logo_white"
          />
        </div>
      </div>{" "}
      <div className="my-10">
        <p className="text-2xl text-center text-(--color-highlight)">
          Let’s see where we can place
        </p>
        <p className="text-6xl md:text-8xl font-bold text-center">YOUR BRAND</p>

        <div className="mt-10 flex items-center justify-center flex-wrap relative z-0">
          {services.map((service, index) => {
            return (
              <div
                typeof="button"
                key={service.id}
                onClick={() => {
                  showService(service.id);
                }}
                className="w-45 sm:w-60 h-60 sm:h-80  p-2 rounded-2xl button relative z-10"
              >
                <div className="w-full h-full mb-5 p-5 flex items-end relative overflow-hidden rounded-xl">
                  <div className="flex justify-between  relative z-10">
                    <div className=" sm:w-[95%]  h-25 text-white">
                      <p className=" text-md font-medium">{service.heading}</p>
                      <p className="text-[.8rem]">{service.subHeading}</p>
                    </div>
                    <div className="w-7 h-7 ml-4 p-2 bg-black rounded-[50%] relative hidden sm:block">
                      <Image
                        fill
                        src={`/images/fdskafhasdflkasdhfs.svg`}
                        alt="arrow_left"
                      />
                    </div>
                  </div>
                  <Image
                    fill
                    sizes="50vw"
                    src={`/images/service/${service.imgSrc}`}
                    alt={`dotvisible_serviceImg-${service.heading}`}
                    className="-z-10"
                  />

                  <div className=" absolute bottom-0  left-0 w-full h-full bg-black mask-linear-to-b mask-t-to-100% z-0"></div>
                </div>
              </div>
            );
          })}
          {activeService && (
            <div className="w-full h-full absolute top-0 left-0 z-10 bg-black  rounded-2xl">
              <div className="p-5 flex justify-center items-center w-full h-full ">
                <div className="py-5  bg-white text-white w-full h-135  border-(--color-primary) border-5 relative rounded-2xl overflow-hidden z-20">
                  <Image
                    fill
                    sizes="20vw"
                    src={`/images/service/${activeService.imgSrc}`}
                    alt={`dotvisible_serviceImg-${activeService.heading}`}
                    className="-z-20"
                  />
                  <div className="w-full pr-5  flex justify-between mb-20 pl-10">
                    <Image
                      width={100}
                      height={100}
                      src={`/images/brandlogowhite.svg`}
                      alt="dotvisible_logo_white"
                      className="w-30 md:w-50 "
                    />
                    <div
                      onClick={() => {
                        showService(null);
                      }}
                      className="button w-7 h-7 rounded-[50%] flex justify-center items-center mt-2  "
                    >
                      <div className="w-7 h-1 bg-(--color-highlight) absolute rotate-45 rounded-2xl"></div>
                      <div className="w-7 h-1 bg-(--color-highlight) absolute -rotate-45 rounded-2xl">
                        {" "}
                      </div>
                    </div>
                  </div>
                  <div className=" px-10 ">
                    <div className="rainbow-box bg-black! w-fit h-fit sm:h-12  px-5 py-2 mb-5">
                      <h2 className="text-lg font-medium">
                        {activeService.heading}
                      </h2>
                    </div>
                    <p className="text-4xl md:text-6xl font-medium mt-5">
                      YOUR BRAND
                    </p>
                    <p className=" font-bold text-xl md:text-5xl mb-5 leading-relaxed inline-block bg-linear-to-r from-[#FFBC5A] via-[#E8540F] to-[#B32A05] bg-clip-text text-transparent">
                      {activeService.subHeading2}
                    </p>
                    <p className="text-sm sm:text-lg">{activeService.para}</p>
                    <div className="w-fit mt-5">
                      <Link href={`/contact`}>
                        <div className="button glassEffect relative text-white h-10 px-5 py-2 rounded-2xl hover:border-b border-white">
                          <p>Know More</p>
                        </div>
                      </Link>
                    </div>
                  </div>

                  <div className="w-full h-full bg-black/80 absolute top-0 left-0 -z-10"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
