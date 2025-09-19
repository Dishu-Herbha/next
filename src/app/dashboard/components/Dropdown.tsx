import * as React from "react";
import Image from "next/image";

interface DropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: { key: string; label: string }[];
}

export default function Dropdown({ value, onChange, options }: DropdownProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectedOption = options.find((option) => option.key === value);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="self-stretch h-12 px-4 py-3 bg-white rounded-sm border border-gray-300 inline-flex justify-between items-center w-full"
      >
        <div className="justify-center text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
          {selectedOption?.label}
        </div>
        <div className="w-6 h-6 relative overflow-hidden">
          <Image
            src="/icons/fa-dropdown.svg"
            alt="Dropdown"
            width={24}
            height={24}
            className={`transform transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-sm shadow-lg z-10">
          {options.map((option) => {
            const isSelected = option.key === value;
            return (
              <div
                key={option.key}
                onClick={() => {
                  onChange(option.key);
                  setIsOpen(false);
                }}
                className="cursor-pointer hover:bg-gray-50"
              >
                {isSelected ? (
                  <div className="self-stretch px-4 py-3 inline-flex justify-start items-center gap-2">
                    <div className="justify-center text-neutral-gray-950 text-sm font-medium font-fira leading-tight">
                      {option.label}
                    </div>
                    <div className="w-6 h-6 relative overflow-hidden">
                      <Image
                        src="/icons/fa-tick.svg"
                        alt="Selected"
                        width={24}
                        height={24}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="self-stretch px-4 py-3 inline-flex justify-start items-center gap-2">
                    <div className="flex-1 justify-center text-neutral-gray-950 text-sm font-normal font-fira leading-tight">
                      {option.label}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
