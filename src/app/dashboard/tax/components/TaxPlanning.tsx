import Image from "next/image";

interface TaxRow {
  section_key: string;
  section_name: string;
  section_desc: string;
  section_max_value: string | number;
  section_current_value: number;
  section_potential_value: number;
  additional_value: number;
  is_eligible: boolean;
  "80ccd2_section_max_old": number;
  "80ccd2_section_max_new": number;
}

interface TaxPlanningProps {
  year: string;
  totalAllowed: number;
  totalPotential: number;
  rows: TaxRow[];
}

export default function TaxPlanning({
  year,
  totalAllowed,
  totalPotential,
  rows,
}: TaxPlanningProps) {
  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-4">
      {/* Heading */}
      <div className="self-stretch inline-flex flex-col md:flex-row justify-start items-start md:items-center gap-0 md:gap-2">
        <div className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
          Tax Planning
        </div>
        <div className="text-neutral-gray-950 text-sm font-normal font-fira leading-tight">
          {year}
        </div>
      </div>
      <div className="overflow-x-auto w-full">
        <div className="self-stretch h-full shadow-[0px_1px_4px_rgba(12,12,13,0.05),0px_1px_4px_rgba(12,12,13,0.10)] inline-flex md:flex flex-col">
          {/* Header */}
          <div className="self-stretch bg-success-50 rounded-tl-lg rounded-tr-lg outline outline-1 outline-offset-[-1px] outline-gray-200  inline-flex justify-start items-center overflow-hidden">
            <div className="w-[588px] p-3 self-stretch border-r border-gray-200 flex-1 flex flex-col justify-center items-start gap-1 ">
              <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                Deductions & Exemptions
              </div>
              <div className="text-neutral-gray-500 text-xs font-normal font-fira leading-none">
                Tax-Saving Investments and Expenses
              </div>
            </div>
            <div className="w-48 p-3 self-stretch px-4 border-r border-gray-200 flex flex-col justify-center items-start gap-1">
              <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                Max. Deduction
              </div>
              <div className="text-neutral-gray-500 text-xs font-normal font-fira leading-none">
                Your Maximum Limit
              </div>
            </div>
            <div className="w-56 p-3 self-stretch px-4 border-r border-gray-200 flex flex-col justify-center items-start gap-1">
              <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                Current Value
              </div>
              <div className="text-neutral-gray-500 text-xs font-normal font-fira leading-none">
                What You&apos;ve Claimed So Far
              </div>
            </div>
            <div className="w-56 p-3 self-stretch px-4 border-r border-gray-200 flex flex-col justify-center items-start gap-1">
              <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                Potential Utilisation
              </div>
              <div className="text-neutral-gray-500 text-xs font-normal font-fira leading-none">
                What You Can Still Save
              </div>
            </div>
          </div>
          {rows.map((row, index) => {
            const isEven = index % 2 === 0;
            const baseBg = isEven ? "bg-white" : "bg-gray-50";
            return (
              <div
                key={index}
                className={`self-stretch flex-1 py-3 ${baseBg} inline-flex justify-start items-start overflow-hidden`}
              >
                <div className="w-[588px] p-3 flex-1 justify-center items-start gap-2 flex flex-col">
                  <div className="flex justify-start items-center gap-2">
                    <div className="text-gray-950 text-sm font-medium font-fira leading-tight">
                      {row.section_key === "other_deductions"
                        ? row.section_name
                        : row.section_desc}
                    </div>

                    {row.section_key === "hra_allowance" && (
                      <Image
                        src="/icons/info.svg"
                        alt="arrow"
                        width={24}
                        height={24}
                      />
                    )}

                    {row.is_eligible && (
                      <div className="bg-orange-50 rounded-sm px-2 py-0.5 text-orange-600 text-xs font-medium font-fira leading-none">
                        ELIGIBLE
                      </div>
                    )}
                  </div>
                  <div className="text-gray-400 text-sm font-normal font-fira leading-tight">
                    {row.section_key === "other_deductions"
                      ? row.section_desc
                      : row.section_desc}
                  </div>
                </div>

                <div className="w-48 p-3 flex flex-col gap-2 justify-center items-start">
                  {row.section_key === "80ccd2" ? (
                    <div className="flex flex-col font-fira gap-1">
                      <div className="flex gap-2 justify-start items-center ">
                        <span className="font-fira text-neutral-gray-400 text-xs font-normal leading-none">
                          Old Regime
                        </span>
                        <span className="font-fira text-neutral-950 text-sm font-medium leading-tight">
                          ₹{" "}
                          {Math.round(
                            row["80ccd2_section_max_old"]
                          ).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex gap-2 justify-start items-center ">
                        <span className="font-fira text-neutral-gray-400 text-xs font-normal leading-none">
                          New Regime
                        </span>
                        <span className="font-fira text-neutral-950 text-sm font-medium leading-tight">
                          ₹{" "}
                          {Math.round(
                            row["80ccd2_section_max_new"]
                          ).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                      {typeof row.section_max_value === "string"
                        ? row.section_max_value
                        : `₹ ${row.section_max_value.toLocaleString("en-IN")}`}
                    </div>
                  )}
                </div>

                <div className="w-56 p-3 justify-start items-start gap-2 flex flex-col">
                  <div className="text-neutral-gray-950 text-sm font-normal font-fira leading-tight">
                    {typeof row.section_current_value === "string"
                      ? row.section_current_value
                      : `₹ ${row.section_current_value.toLocaleString(
                          "en-IN"
                        )}`}
                  </div>
                </div>
                <div className="w-56 p-3 gap-2 flex flex-col">
                  {row.additional_value === 0 ? (
                    <div className="text-success-600 text-sm font-medium font-fira leading-tight">
                      ₹ {row.section_potential_value.toLocaleString("en-IN")}
                    </div>
                  ) : (
                    <div className="flex flex-col font-fira gap-1">
                      <div className="flex gap-2 justify-start items-center ">
                        <span className="font-fira text-neutral-gray-400 text-xs font-normal leading-none">
                          Potiential Value
                        </span>
                        <span className="font-fira text-success-600 text-sm font-medium leading-tight">
                          ₹{" "}
                          {Math.round(
                            row.section_potential_value
                          ).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex gap-2 justify-start items-center ">
                        <span className="font-fira text-neutral-gray-400 text-xs font-normal leading-none">
                          Additional Value
                        </span>
                        <span className="font-fira text-success-600  text-sm font-medium leading-tight">
                          ₹{" "}
                          {Math.round(row.additional_value).toLocaleString(
                            "en-IN"
                          )}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div className="self-stretch bg-success-50 rounded-bl-lg rounded-br-lg  inline-flex justify-start items-center overflow-hidden">
            <div className="flex-1 p-3 self-stretch flex justify-start items-start ">
              <div className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
                Total
              </div>
            </div>
            <div className=" w-56 p-3 flex">
              {" "}
              <div className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
                ₹ {totalAllowed.toLocaleString("en-IN")}
              </div>
            </div>
            <div className=" w-56 p-3 flex">
              {""}
              <div className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
                ₹ {totalPotential.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
