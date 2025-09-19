import EquityMarketCapCard from "./EquityMarketCapCard";

interface FundCategoryCardProps {
  portfolioAllocation: any; // Replace with the correct type
  equityCapData: any; // Replace with the correct type
}

export default function FundCategoryCard({
  portfolioAllocation,
  equityCapData,
}: FundCategoryCardProps) {
  return (
    <div>
      <h2 className="justify-start text-neutral-gray-950 text-lg font-medium font-fira leading-7">
        Mutual Fund Portfolio
      </h2>
      <EquityMarketCapCard portfolioAllocation={portfolioAllocation} equityCapData={equityCapData} />
    </div>
  );
}
