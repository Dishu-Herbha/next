// model/commissionLoss.ts

export interface CommissionProjection {
  commission_lost_till_date: string;
  commission_projection_5_years: string;
  commission_projection_10_years: string;
  commission_projection_20_years: string;
}

export interface CommissionLossComment {
  comment: string;
}

export interface CommissionLostComment extends CommissionLossComment {
  endowment_ratio: string;
  ulips_ratio: string;
}

export interface CommissionLossData {
  loss_commision_projection: CommissionProjection;
  commision_loss_comment: CommissionLossComment;
  commision_lost_comment: CommissionLostComment;
}
