import { CommonUtils } from "@/utils/commonUtils";
import Image from "next/image";

interface CommissionCardProps {
  commissionTillDate?: number;
  commissionProjection?: {
    one_years?: number;
    five_years?: number;
    ten_years?: number;
    fifteen_years?: number;
    twenty_years?: number;
  };
  type?: "3years" | "4years";
}

export default function CommissionCard({
  commissionTillDate,
  commissionProjection,
  type = "4years", // default 4 years
}: CommissionCardProps) {
  // Timeline config
  const projectionItems =
    type === "4years"
      ? [
        { label: "1 Year", value: commissionProjection?.one_years },
        { label: "5 Years", value: commissionProjection?.five_years },
        { label: "10 Years", value: commissionProjection?.ten_years },
        { label: "15 Years", value: commissionProjection?.fifteen_years },
      ]
      : [
        { label: "5 Years", value: commissionProjection?.five_years },
        { label: "10 Years", value: commissionProjection?.ten_years },
        { label: "20 Years", value: commissionProjection?.twenty_years },
      ];

  const sizeClasses = [
    "text-xl leading-none",
    "text-2xl leading-none",
    "text-3xl leading-none",
    "text-4xl leading-none",
  ];

  return (
    <div className="flex-1 bg-[#FFF4F4] rounded-xl shadow-[0_1px_4px_rgba(12,12,13,0.05),0_1px_4px_rgba(12,12,13,0.10)] p-6 flex flex-col md:flex-row gap-5 md:gap-6 self-stretch">
      {/* Left Section */}
      <div className="flex flex-col justify-between pr-6 md:border-r border-gray-200 ">
        <div className="flex items-center gap-1 w-full mb-2">
          <h3 className="block md:hidden text-lg font-medium font-fira leading-7 text-neutral-gray-950">
            Commission lost till date
          </h3>
          <h3 className="hidden md:block text-lg font-medium font-fira leading-7 text-neutral-gray-950">
            Commission <br /> lost till date
          </h3>
          <Image src="/icons/info-icon.svg" alt="info" width={24} height={24} />
        </div>

        <div className="mt-[12px] md:mt-0 flex flex-row md:flex-col items-center md:items-baseline gap-3 md:gap-0">
          <p className="text-[#E63946] text-4xl md:text-5xl font-spirits leading-[60px]">
            {CommonUtils.formatCurrency(commissionTillDate ?? 0)}
          </p>
          <p className="text-sm text-[#737373] font-normal font-fira leading-tight">Approx</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col justify-between flex-1">
        <div className="flex items-center gap-1 md:gap-2 mb-4 md:mb-8">
          <h3 className="text-lg font-medium font-fira leading-7 text-neutral-gray-950 ">
            Commission loss projection
          </h3>
          <Image src="/icons/info-icon.svg" alt="info" width={24} height={24} />
        </div>

        {/* Desktop Timeline */}
        <div className="w-full relative hidden md:block bg-[#FFF6F6] mt-10">
          <div className="flex justify-between w-full relative">
            {/* Horizontal Line */}
            <div className="absolute top-[47px] left-7 right-[50px] h-[2px] bg-gray-300 -translate-y-1/2"></div>

            {projectionItems.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center relative">
                {/* Label */}
                <div className="mb-6 text-sm font-normal text-neutral-gray-950 font-fira whitespace-nowrap leading-tight">
                  {item.label}
                </div>

                {/* Tick */}
                <div className="w-[2px] h-3 bg-gray-300 relative z-10"></div>

                {/* Value */}
                <div
                  className={`mt-6 font-normal text-error-600 font-spirits whitespace-nowrap ${sizeClasses[idx]}`}
                >
                  {CommonUtils.formatCurrency(item.value ?? 0)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="block md:hidden w-60 h-52 relative">
          {projectionItems.map((item, idx) => (
            <div
              key={idx}
              className="absolute text-sm font-normal text-gray-950 font-fira"
              style={{ left: 0, top: idx * 62 + 1 }}
            >
              {item.label}
            </div>
          ))}

          {projectionItems.map((_, idx) => (
            <div
              key={idx}
              className="absolute w-24 h-0 border-t-2 border-gray-300"
              style={{ left: 67, top: idx * 60 + 15 }}
            />
          ))}
          <div className="absolute left-[111px] top-[15px] h-[180px] w-0.5 bg-gray-300 "></div>

          {projectionItems.map((item, idx) => (
            <div
              key={idx}
              className={`absolute font-normal text-red-600 font-spirits whitespace-nowrap ${sizeClasses[idx]}`}
              style={{ left: 172, top: idx * 60 }}
            >
              {CommonUtils.formatCurrency(item.value ?? 0)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
