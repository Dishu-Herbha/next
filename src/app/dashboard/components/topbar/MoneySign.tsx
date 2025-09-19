import { MoneySignUtil } from "@/utils/moneySignUtil";
import Image from "next/image";

type Props = {
  moneySign: string;
};

export const MoneySign = ({ moneySign }: Props) => {
  const moneySignProps = MoneySignUtil(moneySign);
  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 ${moneySignProps.bgColor} rounded`}
    >
      <Image
        className="w-7 h-7"
        src={moneySignProps.imageUrl}
        alt={moneySignProps.moneySign}
        width={28}
        height={28}
      />

      <span
        className={`text-base font-medium font-fira leading-normal ${moneySignProps.textColor}`}
      >
        {moneySignProps.moneySign}
      </span>
    </div>
  );
};
