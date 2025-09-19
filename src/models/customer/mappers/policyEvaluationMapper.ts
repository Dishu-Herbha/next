import { PolicyEvaluation, UserAction } from "../types/policyEvaluation";

export function mapToPolicyEvaluation(data: any): PolicyEvaluation {
  return {
    ipe: data.ipe,
    user_actions: (data.user_actions || []).map(
      (action: any): UserAction => ({
        id: action.id,
        name: action.name,
      })
    ),
  };
}
