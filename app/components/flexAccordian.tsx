"use client";

import Image from "next/image";

const defaultShowcaseImg = [
  "1a75f47c17ed1b3e2b58c20d3287228a402358c4.png",
  "99aaf4c456e55148efe4a191d55e9371861991be.png",
  "5048117f3100fb8a0bb302470cc9b61dde68fae7.png",
  "810047969417078ec17c44eb65c93ea906ab2b91.png",
  "d764117b9301d462c581ccf262599c2fc4bb73f8.png",
  "e5c5ba6d7af558e370f98d304d34631d263e7c66.png",
];

type FlexAccordionProps = {
  showcaseImg?: string[];
  rows?: number;
};

function chunkArray<T>(items: T[], rowCount: number): T[][] {
  const safeRows = Math.max(1, rowCount);
  const perRow = Math.ceil(items.length / safeRows);
  const chunks: T[][] = [];

  for (let i = 0; i < items.length; i += perRow) {
    chunks.push(items.slice(i, i + perRow));
  }

  return chunks;
}

export default function FlexAccordion({
  showcaseImg = defaultShowcaseImg,
  rows = 2,
}: FlexAccordionProps) {
  const imageRows = chunkArray(showcaseImg, rows);

  return (
    <div className="flex flex-col gap-2 w-full">
      {imageRows.map((rowImages, rowIndex) => (
        <div
          key={rowIndex}
          className="group/gallery flex flex-col md:flex-row gap-2 h-fit w-full"
        >
          {rowImages.map((img, index) => (
            <div
              key={img}
              className="
                relative h-40 sm:h-60 md:h-80 rounded-xl overflow-hidden
                md:flex-1 md:min-w-0
                transition-[flex-grow,flex-basis] duration-300 ease-in-out
                md:hover:flex-[2.2]
                md:group-hover/gallery:not-[&:hover]:flex-[0.7]
              "
            >
              <Image
                src={`/images/showcase/${img}`}
                alt={`Showcase image ${rowIndex * rowImages.length + index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
