"use client";
import Image from "next/image";
import React from "react";
import LegendItem, { LegendItemProps } from "./fbs/LegendItem";

interface FbsScoreBarProps {
  score: number;
}

/**
 * A segmented progress bar component that displays a score with a dynamic marker.
 * The bar is colored with a gradient, and the marker moves to indicate the score's position.
 * This component is fully responsive and uses CSS Grid for a robust layout.
 */
const FbsScoreBar: React.FC<FbsScoreBarProps> = ({ score }) => {
  const segments = [
    "from-[#FF7752] to-[#FF8F4E]",
    "from-[#FF9B4C] to-[#FFB448]",
    "from-[#FFBE47] to-[#EDCD4F]",
    "from-[#DBD05E] to-[#B6D27A]",
    "from-[#A7D482] to-[#80D89D]",
  ];

  const legendData: LegendItemProps[] = [
    { range: "0 to 30", label: "Poor", colorClass: "text-error-500" },
    { range: "31 to 60", label: "Average", colorClass: "text-yellow-600" },
    { range: "61 to 100", label: "Good", colorClass: "text-success-600" },
  ];

  // Clamp the score to be within the 0-100 range for calculations and display.
  const clampedScore = Math.min(100, Math.max(0, score));
  const activeIndex =
    clampedScore === 0 ? 0 : Math.floor((clampedScore - 1) / 20);

  const widthsFr = segments.map(() => 20); // All segments have equal width
  const totalFr = 100;

  // --- Precise Marker Position Calculation (This logic now works correctly) ---

  // 1. Calculate the starting position of the active segment.
  const cumulativeFr = widthsFr
    .slice(0, activeIndex)
    .reduce((acc, w) => acc + w, 0);
  const cumulativePercent = (cumulativeFr / totalFr) * 100;
  const activeSegmentWidthPercent = (widthsFr[activeIndex] / totalFr) * 100;

  // 2. Calculate the score's progress *within* the active segment.
  const segmentStartScore = activeIndex * 20;
  const progressInSegment = (clampedScore - segmentStartScore) / 20;

  // 3. Position the marker based on the segment's start and the score's progress within it.
  const markerPositionPercent =
    cumulativePercent + progressInSegment * activeSegmentWidthPercent;

  return (
    // <div className="w-full max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 font-sans box-border">
    <div className="w-full h-full bg-white rounded-xl shadow-md pt-6 pl-6 pr-6 pb-10 font-sans box-border">
      {/* Header */}
      <div className="flex items-center gap-2 ">
        <span className="text-lg font-medium font-fira text-neutral-gray-950 leading-7">
          FBS
        </span>
        <span className="text-sm text-neutral-gray-950 font-normal font-fira leading-normal">
          (Financial Behaviour Score)
        </span>
        <Image src="/icons/info.svg" alt="arrow" width={24} height={24} />
      </div>

      {/* <ScoreLegend /> */}
      <div className="flex w-full flex-row gap-2 mt-2 sm:w-auto sm:flex-wrap sm:gap-5 md:mb-6">
        {legendData.map((item) => (
          <LegendItem
            key={item.label}
            range={item.range}
            label={item.label}
            colorClass={item.colorClass}
          />
        ))}
      </div>

      <div className="flex items-center gap-3 sm:gap-2 mt-32">
        <span className="text-xs font-semibold font-inter text-zinc-700 sm:text-lg sm:font-medium sm:font-fira sm:text-neutral-gray-950 leading-7">
          0
        </span>

        <div className="relative w-full h-4 sm:h-8">
          {/* Segmented Bar */}
          <div
            className="grid items-center h-full w-full gap-x-[3px]"
            style={{ gridTemplateColumns: "repeat(5, 1fr)" }} // Simplified grid definition
          >
            {segments.map((gradient, i) => (
              <div
                key={i}
                className={`relative h-4 sm:h-8 bg-gradient-to-r ${gradient} transition-all duration-300 ease-out ${i === activeIndex ? "scale-y-[1.375] z-10" : ""
                  } ${i === 0 ? "rounded-l-xl" : ""} ${i === segments.length - 1 ? "rounded-r-xl" : ""
                  }`}
              />
            ))}
          </div>

          {/* Marker */}
          <div
            className="absolute flex flex-col items-center transition-all duration-300 ease-out"
            style={{
              left: `${markerPositionPercent}%`,
              top: "-4.4rem",
              transform: "translateX(-50%)",
            }}
          >
            <div className="bg-[#4E85B8] text-neutral-gray-white text-3xl leading-9 font-spirits font-normal px-1 py-2 rounded-md shadow-md">
              {clampedScore}
            </div>
            <div className="w-px h-3 bg-[#4E85B8]" />
          </div>
        </div>
        <span className="text-xs font-semibold font-inter text-zinc-700 sm:text-lg sm:font-medium sm:font-fira sm:text-neutral-gray-950 leading-7">
          100
        </span>
      </div>
    </div>
  );
};

export default FbsScoreBar;
