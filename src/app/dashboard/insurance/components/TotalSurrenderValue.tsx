"use client";

import Image from "next/image";
import LabelValueCard from "./LabelValueCard";
import { CommonUtils } from "@/utils/commonUtils";

interface SurrenderTopSectionProps {
  NOP: number;
  value: string | number;
  annualPremium: number;
  netSavings: number;
}

export default function SurrenderTopSection({
  NOP,
  value,
  annualPremium,
  netSavings,
}: SurrenderTopSectionProps) {
  return (
    <div className="flex md:gap-6 gap-5 flex-col md:flex-row">
      <div className="w-full md:flex-1 bg-success-50 rounded-lg md:p-6 p-5 flex flex-col justify-between">
        <div className="flex items-center  mb-4 md:mb-2">
          <div className="bg-success-100 p-3 rounded-md mr-5">
            <Image
              src="/icons/surrender-icon.svg"
              alt="Surrender Icon"
              width={24}
              height={24}
            />
          </div>
          <p className="text-black/80 md:text-lg  text-base font-medium font-fira md:leading-7 leading-normal">
            Total Surrender value received
          </p>
        </div>
        <p className="text-success-600 font-normal md:text-5xl text-4xl font-spirits md:leading-[60px] leading-10">
          {value}
        </p>
      </div>

      <div className="w-full md:flex-1 flex flex-col gap-4">
        <LabelValueCard label="Number of Policies (NOP)" value={NOP} />
        <LabelValueCard
          label="Annual Premium saved"
          value={CommonUtils.formatIndianCurrency(annualPremium)}
        />
        <LabelValueCard
          label="Commission Saved"
          value={CommonUtils.formatIndianCurrency(netSavings)}
        />
      </div>
    </div>
  );
}
