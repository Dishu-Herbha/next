"use client";

import { MfOverlap } from "@/models/workbook/model/page5";
import Image from "next/image";
import { useRef } from "react";

interface PortfolioOverlapProps {
  data?: MfOverlap[];
}

// Fixed palette for first 5 items
const fixedPalettes: [string, string, string][] = [
  ["bg-purple-300", "bg-purple-500", "bg-purple-700"], // idx 0
  ["bg-brown-300", "bg-brown-500", "bg-brown-700"], // idx 1
  ["bg-blue-300", "bg-blue-500", "bg-blue-700"], // idx 2
  ["bg-green-300", "bg-green-500", "bg-green-700"], // idx 3
  ["bg-[#BFB59A]", "bg-inverse-brown-500", "bg-inverse-brown-700"], // idx 4
];

export default function PortfolioOverlap({ data }: PortfolioOverlapProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.querySelector("div");
      if (card) {
        const cardWidth = (card as HTMLElement).offsetWidth + 16;
        container.scrollBy({
          left: direction === "left" ? -cardWidth : cardWidth,
          behavior: "smooth",
        });
      }
    }
  };

  if (!data || data.length === 0) {
    return <p>No portfolio overlap data available.</p>;
  }

  return (
    <div>
      {/* Title + Buttons */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-medium">Portfolio Overlap (Top 5)</h2>

        <div className="hidden md:flex gap-4">
          <button onClick={() => scroll("left")}>
            <Image
              src="/icons/left-scroll-icon.svg"
              alt="scroll left"
              width={44}
              height={44}
            />
          </button>
          <button onClick={() => scroll("right")}>
            <Image
              src="/icons/right-scroll-icon.svg"
              alt="scroll right"
              width={44}
              height={44}
            />
          </button>
        </div>
      </div>

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="flex md:overflow-x-auto md:flex-nowrap gap-4 flex-col md:flex-row py-2 scroll-smooth"
      >
        {data.map((item, idx) => {
          const colors = fixedPalettes[idx % fixedPalettes.length]; // fallback cycle
          return (
            <div
              key={idx}
              className="bg-white rounded-lg p-5 flex flex-col flex-[0_0_31.5%] min-w-[280px] md:min-w-[320px]"
            >
              {/* Top row */}
              <div className="flex flex-row items-start gap-3">
                <span className="w-3/4 text-left break-words font-normal font-fira text-sm leading-tight text-neutral-gray-500">
                  {item.fund1}
                </span>

                <span className="w-1/4 whitespace-nowrap font-medium font-fira text-lg text-black text-center leading-relaxed self-end">
                  {item.overlap}%
                </span>

                <span className="w-3/4 text-right break-words font-normal font-fira text-sm leading-tight text-neutral-gray-500">
                  {item.fund2}
                </span>
              </div>

              {/* Overlap bar */}
              <div className="h-5 md:h-5 w-full flex overflow-hidden mt-2 rounded-sm">
                <div className={`w-3/4 ${colors[0]}`} />
                <div className={`w-1/4 ${colors[1]}`} />
                <div className={`w-3/4 ${colors[2]}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
