// mappers/policyMapper.ts

import { Policy } from "../model/surrenderImpact";

export function mapToWorkbookPolicy(data: any): Policy {
  return {
    id: data.id,
    policy_name: data.policy_name,
    plan_type: data.plan_type,
    action_taken: data.action_taken,
    last_updated_at: data.last_updated_at,
    surrender_val_received: data.surrender_val_received,
    premium_saved: data.premium_saved,
    commission_saved: data.commission_saved,
  };
}

export function mapToWorkbookPolicies(data: any[]): Policy[] {
  return data.map(mapToWorkbookPolicy);
}
