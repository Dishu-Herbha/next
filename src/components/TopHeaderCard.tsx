import Image from "next/image";
import Link from "next/link";

export default function TopHeaderCard({
  title,
  lastSynced,
  image,
  link = "dashboard",
}: TopHeaderCardProps) {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center w-full">
        {/* Left Section: icon + title (+ mobile lastSynced below) */}

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-8 sm:h-8 relative overflow-hidden">
            <Image
              src={`/icons/${image}`}
              alt={title}
              width={32}
              height={32}
              className="flex-shrink-0"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-neutral-gray-950 text-lg font-medium font-fira leading-7">
                {title}
              </span>
              <Link href={link}>
                <Image
                  src="/icons/title-tap.svg"
                  alt="arrow"
                  width={24}
                  height={24}
                />
              </Link>
            </div>

            {/* Mobile: show "As on ..." below */}
            <span className="block sm:hidden text-neutral-gray-400 text-xs font-normal font-fira leading-none">
              {lastSynced}
            </span>
          </div>
        </div>

        {/* Desktop: show "Last updated ..." on right */}
        <span className="hidden sm:block text-neutral-gray-400 text-xs font-normal font-fira leading-none">
          {lastSynced}
        </span>
      </div>
    </div>
  );
}

type TopHeaderCardProps = {
  title: string;
  lastSynced: string;
  image: string;
  link?: string;
};
