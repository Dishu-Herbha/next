import AssetSummaryCard from "@/app/dashboard/investments/components/AssetSummaryCard";
import ConfigTable from "@/components/ConfigTable";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import AssetColorBox from "./AssetColorBox";

function ClassificationTable({
  title,
  subTitle,
  isMobile,
  summaryItems,
  tableItems,
  tableColumns,
  selectedKey,
  onSelectKey,
  isExpanded,
  onToggleExpand,
  showTableTitle = false,
}) {
  const itemKeys = Object.keys(summaryItems);

  if (itemKeys.length === 0) {
    return (
      <div className="p-5 shadow-md rounded-lg bg-white font-fira">
        <div className="justify-start text-neutral-gray-950 text-lg font-medium leading-7">
          {title}
        </div>
        <div className="justify-start text-neutral-gray-500 text-sm font-normal leading-tight mt-1">
          {subTitle}
        </div>
        <div className="p-8 text-center text-gray-500">
          No data available to display.
        </div>
      </div>
    );
  }

  if (!selectedKey) {
    return <div className="p-8 text-center text-gray-500">Loading...</div>;
  }

  const activeItem = summaryItems[selectedKey];
  const activeTableRows = tableItems[selectedKey] || [];
  const canExpand = activeTableRows.length > 5;
  const displayedRows = isExpanded
    ? activeTableRows
    : activeTableRows.slice(0, 5);

  const ViewToggleButton = () =>
    canExpand && (
      <button
        onClick={onToggleExpand}
        style={{ backgroundColor: activeItem.bgColor }}
        className="w-full text-center py-3 text-neutral-gray-950 text-sm font-medium font-fira leading-tight flex items-center justify-center gap-2"
      >
        {isExpanded ? "View Less" : "View All"}
        {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
      </button>
    );

  const DesktopLayout = () => (
    <div className="mx-auto mt-5 flex flex-col gap-5">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {itemKeys.map((key) => (
          <AssetSummaryCard
            key={key}
            assetKey={key}
            asset={summaryItems[key]}
            isSelected={selectedKey === key}
            onClick={onSelectKey}
            lineColor={summaryItems[key].lineColor}
            textColor={summaryItems[key].textColor}
            bgColor={summaryItems[key].bgColor}
            borderColor={summaryItems[key].borderColor}
          />
        ))}
      </div>
      <div className="space-y-3">
        {showTableTitle && (
          <h2 className="justify-start text-neutral-gray-950 text-base font-medium font-fira leading-normal flex items-center">
            <AssetColorBox color={activeItem.color} />
            <span>{activeItem.title}</span>
          </h2>
        )}
        <ConfigTable
          columns={tableColumns}
          rows={activeTableRows}
          headerColor={activeItem.headerColor}
        />
      </div>
    </div>
  );

  const MobileLayout = () => (
    <div className="mt-5 mx-auto">
      <div className="grid grid-cols-1 gap-5">
        {itemKeys.map((key) => {
          const isSelected = selectedKey === key;
          const item = summaryItems[key];
          return (
            <div key={key}>
              <AssetSummaryCard
                assetKey={key}
                asset={item}
                isSelected={isSelected}
                onClick={onSelectKey}
                lineColor={item.lineColor}
                textColor={item.textColor}
                bgColor={item.bgColor}
                borderColor={item.borderColor}
              />
              {isSelected && (
                <div className="mt-2 bg-white rounded-lg border border-gray-200/80 overflow-hidden">
                  <ConfigTable
                    columns={tableColumns}
                    rows={displayedRows}
                    headerColor={item.headerColor}
                  />
                  {canExpand && <ViewToggleButton />}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="p-6 shadow-md rounded-lg bg-white font-fira">
      <div className="justify-start text-neutral-gray-950 text-lg font-medium leading-7">
        {title}
      </div>
      <div className="justify-start text-neutral-gray-500 text-sm font-normal leading-tight mt-1">
        {subTitle}
      </div>
      {isMobile ? <MobileLayout /> : <DesktopLayout />}
    </div>
  );
}
export default ClassificationTable;
