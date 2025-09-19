import PropTypes from "prop-types";
import ContactCard from "./assistance_desk/ContactCard";

// --- Assistance Desk Component ---
// This component orchestrates the display of contact cards based on customer data.
export const AssistanceDesk = ({ title, customer, isHorizontal, subtitle }) => {
  const contacts = [];

  // 1. Conditionally add the Financial Advisor (FC)
  if (customer && customer.fc_name && customer.fc_profile_link) {
    contacts.push({
      name: customer.fc_name,
      role: "Qualified Financial Advisor",
      imageUrl: customer.fc_profile_link,
      isQFA: true, // This flag determines if the meeting button is shown
    });
  }

  return (
    <div className="w-full h-full flex flex-col font-fira ">
      <h2
        className={`text-neutral-gray-950 text-lg font-medium leading-7 font-fira  ${
          subtitle ? "mb-2" : "mb-3"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <div className="text-sm font-normal font-fira text-neutral-gray-950 leading-tight mb-3">
          {subtitle}
        </div>
      )}
      <div className="flex shadow-md rounded-[8px] flex-col md:justify-start items-stretch ">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.name + contact.role}
            name={contact.name}
            isHorizontal={isHorizontal}
            role={contact.role}
            imageUrl={contact.imageUrl}
            onMeetingButtonClick={() => {
              console.log(`Schedule meeting with ${contact.name}`);
            }}
            onChatButtonClick={() => {
              window.open("https://wa.me/", "_blank");
            }}
          />
        ))}
      </div>
    </div>
  );
};

AssistanceDesk.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  customer: PropTypes.shape({
    fc_name: PropTypes.string,
    fc_profile_link: PropTypes.string,
    execution_name: PropTypes.string,
    execution_profile_link: PropTypes.string,
  }).isRequired,
};
