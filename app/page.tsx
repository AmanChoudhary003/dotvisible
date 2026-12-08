import Image from "next/image";
import Link from "next/link";
import SwiperCards from "./components/swipercards";
import FlexCarousel from "./components/flexcarousel";

export default function Home() {
  return (
    <div className="">
      <div className="min-h-screen  w-full py-10 homeBanner relative">
        <Image
          className="z-0"
          fill
          src={`/images/lafhsdalfhsdfhasdflsf.jpg`}
          alt="dotvisible_herobanner_img"
          loading="eager"
        />
        <div className="w-full h-full bg-black/70 top-0 left-0 absolute z-10 "></div>

        <div className="w-full h-[90%] absolute z-20 flex justify-center items-end">
          <Link href={``}>
            <div className="button glassEffect text-white h-10 px-5 py-2 rounded-2xl hover:border-b border-white">
              <p>Know More</p>
            </div>
          </Link>
        </div>
      </div>
      <div>
        <div className="flex justify-between">
          <p className="hidden md:block">Out of the ordinary. Into focus.</p>
          <p>01 — Our perspective</p>
        </div>
        <p className="text-2xl font-medium">
          Visibility is not just about being <i>seen</i>. It's about being{" "}
          <span className="text-(--color-highlight) ">remembered.</span>
        </p>
        <div>
          <SwiperCards />
        </div>
      </div>
      <div>
        <p>02 — The PROBLEM</p>
        <p className="text-2xl font-medium">
          Your customers <br /> are everywhere.{" "}
        </p>

        <div className="w-full h-50 md:h-100">
          <FlexCarousel
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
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
            autoplay={false}
            interval={4}
            captureWheel
          />
        </div>
        <div className="text-end">
          Is your{" "}
          <span className="text-(--color-highlight) text-4xl">BRAND?</span>
        </div>
      </div>

      <div>
        <div className="sm:flex md:flex-row-reverse justify-between">
          <p className="">03 — The solution</p>
          <p className="text-2xl">
            <span className="text-(--color-highlight) ">Everywhere</span> your{" "}
            <br /> brand needs to be
          </p>
        </div>

        <div>


          
        </div>
      </div>

    </div>
  );
}
