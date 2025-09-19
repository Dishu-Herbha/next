"use client";

interface LabelValueCardProps {
  label: string;
  value: string | number;
  single?: boolean;
}

export default function LabelValueCard({
  label,
  value,
  single,
}: LabelValueCardProps) {
  return (
    <div
      className={`p-3 rounded-lg flex justify-between items-center
       ${
         single
           ? "bg-green-50 w-full shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05),0px_1px_4px_0px_rgba(12,12,13,0.10)]"
           : "bg-green-50"
       }

      `}
    >
      {/* Left label with green bar */}
      <div className="flex items-center gap-2">
        <div className={`w-1  ${single ? "h-7" : "h-6"} bg-success-600`} />
        <span
          className={`text-neutral-gray-950 font-fira   ${
            single
              ? "text-lg font-medium leading-7"
              : "text-base font-normal  leading-normal"
          }   `}
        >
          {label}
        </span>
      </div>

      {/* Value */}
      <span
        className={`text-neutral-gray-950 font-normal font-spirits
          ${single ? "text-4xl leading-10" : "text-2xl leading-0"}
        `}
      >
        {value}
      </span>
    </div>
  );
}
