import Image from "next/image";



export default function Home() {
  return (
    <div>
      <div className="min-h-screen w-full homeBanner relative">
        <Image
        className="z-0"
          fill
          src={`/images/lafhsdalfhsdfhasdflsf.jpg`}
          alt="dotvisible_herobanner_img"
        />
        <div className="w-full h-full bg-black/70 top-0 left-0 absolute z-10 "></div>
      </div>
    </div>
  );
}
