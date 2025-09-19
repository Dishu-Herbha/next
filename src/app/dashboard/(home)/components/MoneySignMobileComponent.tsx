import { MoneySignUtil } from "@/utils/moneySignUtil";
import Image from "next/image";

type Props = {
  moneySign: string;
  userName: string;
};

export function MoneySignMobileComponent({ moneySign, userName }: Props) {
  const moneySignProps = MoneySignUtil(moneySign);
  return (
    <div className="md:hidden w-full p-4 bg-neutral-gray-white rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.10)] flex justify-between items-center">
      {/* Left: Name */}
      <div className="text-black/80 text-lg font-medium font-fira leading-7">
        {userName}
      </div>

      {/* Right: Badge */}

      <div
        className={`p-1 ${moneySignProps.bgColor} rounded flex items-center gap-2`}
      >
        <Image
          src={moneySignProps.imageUrl}
          alt={moneySignProps.moneySign}
          width={24}
          height={24}
        />
        <span
          className={`${moneySignProps.textColor} text-xs font-medium font-fira leading-none`}
        >
          {moneySignProps.moneySign}
        </span>
      </div>
    </div>
  );
}
