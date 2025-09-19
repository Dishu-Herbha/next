export interface UserAction {
  id: number;
  name: string;
}

export interface PolicyEvaluation {
  ipe: any[]; // Update this type later when ipe structure is known
  user_actions: UserAction[];
}
