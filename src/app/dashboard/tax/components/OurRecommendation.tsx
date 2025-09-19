import RegimeTaxCard from "./recommendation/RegimeTaxCard";
import SavingCard from "./recommendation/SavingCard";

interface SavingCardProps {
  saving: number;
  additonalSaving: number;
}

interface RegimeTaxCardProps {
  income: number;
  tax: number;
  taxRate: number;
  isRecommended?: boolean;
}

interface OurRecommendationProps {
  saving: SavingCardProps;
  oldRegime: RegimeTaxCardProps;
  newRegime: RegimeTaxCardProps;
}

export default function OurRecommendation({
  saving,
  oldRegime,
  newRegime,
}: OurRecommendationProps) {
  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-4">
      <div className="self-stretch inline-flex justify-start items-center gap-1">
        <div className="justify-start text-neutral-gray-950 text-lg font-medium font-fira leading-7">
          Our Recommendation
        </div>
      </div>

      {/* Cards */}
      <div className="self-stretch flex flex-col md:flex-row gap-6">
        <SavingCard
          saving={saving.saving}
          additonalSaving={saving.additonalSaving}
        />
        <RegimeTaxCard
          title="Old Regime"
          income={oldRegime.income}
          tax={oldRegime.tax}
          taxRate={oldRegime.taxRate}
          isRecommended={oldRegime.isRecommended}
        />
        <RegimeTaxCard
          title="New Regime"
          income={newRegime.income}
          tax={newRegime.tax}
          taxRate={newRegime.taxRate}
          isRecommended={newRegime.isRecommended}
        />
      </div>
    </div>
  );
}
