// mapper/commissionLossMapper.ts

import { CommissionLossData } from "../model/commissionLoss";

export const mapCommissionLoss = (data: any): CommissionLossData => ({
  loss_commision_projection: {
    commission_lost_till_date:
      data.loss_commision_projection?.commission_lost_till_date ?? "0",
    commission_projection_5_years:
      data.loss_commision_projection?.commission_projection_5_years ?? "0",
    commission_projection_10_years:
      data.loss_commision_projection?.commission_projection_10_years ?? "0",
    commission_projection_20_years:
      data.loss_commision_projection?.commission_projection_20_years ?? "0",
  },
  commision_loss_comment: {
    comment: data.commision_loss_comment?.comment ?? "",
  },
  commision_lost_comment: {
    comment: data.commision_lost_comment?.comment ?? "",
    endowment_ratio: data.commision_lost_comment?.endowment_ratio ?? "",
    ulips_ratio: data.commision_lost_comment?.ulips_ratio ?? "",
  },
});
