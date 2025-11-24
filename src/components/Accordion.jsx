import { useState } from "react";
import { GoChevronLeft, GoChevronDown } from "react-icons/go";
const Accordion = ({ items }) => {
  const [expandedIndex, setExpandedIndex] = useState(-1);

  const handleClick = (index) => {
    setExpandedIndex((currentExpandedIndex) => {
      if (currentExpandedIndex === index) {
        return -1;
      } else {
        return index;
      }
    });
  };

  const renderContent = items.map((item, index) => {
    const isExpanded = index === expandedIndex;
    const icon = (
      <span className="text-2xl">{isExpanded ? <GoChevronDown /> : <GoChevronLeft />}</span>
    );
    return (
      <div key={item.id}>
        <div
          className="border-b flex justify-between p-3 bg-gray-50 cursor-pointer"
          onClick={() => handleClick(index)}
        >
          {item.label}
          {icon}
        </div>
        {isExpanded && (
          <div className="border-b p-5 bg-white">{item.content}</div>
        )}
      </div>
    );
  });
  return <div className="border-x border-t rounded">{renderContent}</div>;
};
export default Accordion;
