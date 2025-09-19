export interface BehaviouralBiases {
  biases: string[];
}

export interface BuildingPhase {
  age_group: string;
  phases: string[];
}

export interface Dependency {
  total: string;
  spouse: string;
  children: string;
  father: string;
  mother: string;
  relative: string;
}

export interface Relative {
  age: number;
}

// export interface Parent {}

export interface Spouseoc {
  age: number;
  relation: string;
  occupation: string;
  yearly_income: number;
  user_code: string;
}

export interface Child {
  age: number;
}

export interface Dependents {
  relative_dependency: boolean;
  parent_dependency: boolean;
  parent_dependent_status: string;
  is_parent_senior_citizen: string;
  spouse_dependency: boolean;
  has_children: boolean;
  marital_status: string;
  relatives: Relative[];
  // parents: Parent[];
  spouseoc: Spouseoc;
  children: Child[];
}

export interface WorkbookPage1 {
  full_name: string;
  age: number;
  meeting_type: string | null;
  marital_status: string;
  meeting_start: string;
  meeting_end: string;
  money_sign: string;
  last_calculated_date: string;
  behavioural_biases: BehaviouralBiases;
  fbs: number;
  gen_profile: string;
  gen_profile_desc: string;
  gen_last_updated_at: string;
  building_phase: BuildingPhase;
  dependency: Dependency;
  dependents: Dependents;
}
