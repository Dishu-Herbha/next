// models/policy.ts

export interface Policy {
  id: number;
  policy_name: string;
  plan_type: string;
  action_taken: string;
  last_updated_at: string;
  surrender_val_received: string;
  premium_saved: string;
  commission_saved: string;
}
