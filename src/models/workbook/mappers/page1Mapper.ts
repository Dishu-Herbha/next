import { WorkbookPage1 } from "../model/page1";

export function mapToWorkbookPage1(data: any): WorkbookPage1 {
  return {
    full_name: data.full_name ?? "",
    age: data.age,
    meeting_type: data.meeting_type,
    marital_status: data.marital_status,
    meeting_start: data.meeting_start,
    meeting_end: data.meeting_end,
    money_sign: data.money_sign,
    last_calculated_date: data.last_calculated_date,
    behavioural_biases: {
      biases: data.behavioural_biases?.biases || [],
    },
    fbs: data.fbs,
    gen_profile: data.gen_profile,
    gen_profile_desc: data.gen_profile_desc,
    gen_last_updated_at: data.gen_last_updated_at,
    building_phase: {
      age_group: data.building_phase.age_group,
      phases: data.building_phase.phases || [],
    },
    dependency: data.dependency,
    dependents: {
      relative_dependency: data.dependents.relative_dependency,
      parent_dependency: data.dependents.parent_dependency,
      parent_dependent_status: data.dependents.parent_dependent_status,
      is_parent_senior_citizen: data.dependents.is_parent_senior_citizen,
      spouse_dependency: data.dependents.spouse_dependency,
      has_children: data.dependents.has_children,
      marital_status: data.dependents.marital_status,
      relatives: data.dependents.relatives || [],
      // parents: data.dependents.parents || [],
      spouseoc: data.dependents.spouseoc,
      children: data.dependents.children || [],
    },
  };
}
