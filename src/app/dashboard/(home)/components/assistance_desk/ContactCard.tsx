import PrimaryButtonIcon from "@/app/dashboard/(home)/components/buttons/PrimartButtonIcon";
import PrimaryButton from "@/app/dashboard/(home)/components/buttons/PrimaryButton";
import ProfileInfo from "./ProfileInfo";

const ContactCard = ({
  name,
  role,
  imageUrl,
  isHorizontal,
  onMeetingButtonClick,
  onChatButtonClick,
}) => {
  return (
    // Main container:
    <div className="flex-1 p-5 bg-blue-50 rounded flex flex-col justify-center border min-w-72 border-gray-200 ">
      {isHorizontal ? (
        // Vertical Layout
        <div className="flex flex-col justify-between h-full gap-3">
          <ProfileInfo imageUrl={imageUrl} name={name} role={role} />
          {/* Bottom Row: Buttons */}
          <div className="flex flex-col md:flex-row items-center gap-5 w-full">
            <div className="w-full md:flex-1">
              <PrimaryButton
                title={"Schedule a meeting"}
                onClick={onMeetingButtonClick}
              />
            </div>
            <div className="w-full md:flex-1">
              <PrimaryButtonIcon title={"Chat"} onClick={onChatButtonClick} />
            </div>
          </div>
        </div>
      ) : (
        // Horizontal Layout
        <div className="flex flex-col md:flex-row justify-between md:items-center w-full gap-4">
          <ProfileInfo imageUrl={imageUrl} name={name} role={role} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:w-3/5">
            <PrimaryButton
              title={"Schedule a meeting"}
              onClick={onMeetingButtonClick}
            />
            <PrimaryButtonIcon
              title={"Chat"}
              onClick={onChatButtonClick}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactCard;
