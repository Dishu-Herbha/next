interface SavingCardProps {
  saving: number;
  additonalSaving: number;
}

export default function SavingCard({
  saving,
  additonalSaving,
}: SavingCardProps) {
  return (
    <div
      className="self-stretch p-6 bg-success-50 rounded-lg 
    shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)]
    inline-flex flex-col justify-start items-start gap-3 md:gap-5 flex-1"
    >
      {/* Title */}
      <div className="text-black/80 text-lg font-medium font-fira leading-7">
        Potential Tax Savings
      </div>

      {/* Amount Section */}
      <div className="flex flex-col justify-start items-start gap-2 w-full">
        <div className="text-success-600 text-5xl font-normal font-spirits leading-[60px]">
          ₹ {saving != null ? saving.toLocaleString("en-IN") : "0"}
        </div>

        <div className="inline-flex justify-start items-baseline gap-1 w-full">
          <div className="text-gray-600 text-sm font-normal font-fira leading-tight">
            On additional Investment of
          </div>
          <div className="text-gray-950 text-sm font-medium font-fira leading-tight">
            ₹{" "}
            {additonalSaving != null
              ? additonalSaving.toLocaleString("en-IN")
              : "0"}
          </div>
        </div>
      </div>
    </div>
  );
}
