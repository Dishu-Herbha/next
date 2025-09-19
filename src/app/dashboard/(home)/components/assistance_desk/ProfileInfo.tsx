import Image from "next/image";

function ProfileInfo({ imageUrl, name, role }) {
  return (
    <div className="flex flex-row justify-start items-center text-left gap-2">
      <Image
        className="rounded-full object-cover flex-shrink-0"
        height={48}
        width={48}
        src={imageUrl}
        alt={`Profile of ${name}`}
      />
      <div>
        <div className="text-neutral-gray-950 text-base font-medium font-fira leading-normal">
          {name}
        </div>
        <div className="text-neutral-gray-500 text-sm font-normal font-fira leading-tight">
          {role}
        </div>
      </div>
    </div>
  );
}

export default ProfileInfo;
