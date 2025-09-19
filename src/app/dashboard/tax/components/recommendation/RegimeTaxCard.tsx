"use client";

interface TaxCardProps {
  title?: string;
  income: number;
  tax: number;
  isRecommended?: boolean;
  taxRate: number;
}

export default function RegimeTaxCard({
  title = "New Regime",
  income,
  tax,
  isRecommended = false,
  taxRate,
}: TaxCardProps) {
  return (
    <div
      className={`relative w-full p-6 bg-white rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05),0px_1px_4px_0px_rgba(12,12,13,0.10)] flex flex-col justify-start items-start gap-10 flex-1`}
    >
      {/* Recommended Tag */}
      {isRecommended && (
        <div className="absolute top-6 -right-2.5">
          {/* Main ribbon body */}
          <div className="px-3 py-1 bg-warning-yellow-100 rounded-tl-sm rounded-bl-sm">
            <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
              Recommended
            </div>
          </div>
          {/* Folded corner element */}
          <div className="absolute top-full right-0 w-0 h-0
                       border-t-[8px] border-t-[#D99E06]
                       border-r-[10px] border-r-transparent"/>
        </div>
      )}

      <div className="self-stretch flex flex-col justify-center items-start gap-4">
        {/* Title */}
        <div className="self-stretch inline-flex justify-start items-center gap-4">
          <div className="text-black-80 text-lg font-medium font-fira leading-7">
            {title}
          </div>
        </div>

        {/* Income + Tax Info */}
        <div className="self-stretch flex flex-col justify-center items-start gap-4">
          {/* Income */}
          <div className="self-stretch flex flex-col justify-center items-start gap-1">
            <div className="self-stretch inline-flex justify-start items-center gap-1">
              <div className="text-neutral-gray-600 text-sm font-normal font-fira leading-tight">
                Your annual Income:
              </div>
              <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                ₹{income != null ? income.toLocaleString("en-IN") : "0"}
              </div>
            </div>
          </div>

          {/* Tax */}
          <div className="flex flex-col justify-start items-start gap-1">
            <div className="text-neutral-gray-950 text-base font-medium font-fira leading-normal">
              Income Tax:
            </div>
            <div className="text-neutral-gray-800 text-3xl font-normal font-spirits leading-9">
              ₹ {tax != null ? tax.toLocaleString("en-IN") : "0"}
            </div>
            <div className="self-stretch inline-flex justify-start items-center gap-1">
              <div className="text-neutral-gray-600 text-sm font-normal font-fira leading-tight">
                Effective Tax Rate:
              </div>
              <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                {taxRate != null ? taxRate.toFixed(2) : "0.00"}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
