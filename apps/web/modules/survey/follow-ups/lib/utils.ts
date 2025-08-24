import { IS_FORMBRICKS_CLOUD, PROJECT_FEATURE_KEYS } from "@/lib/constants";
import { TOrganizationBillingPlan } from "@formbricks/types/organizations";

export const getSurveyFollowUpsPermission = async (
  billingPlan: TOrganizationBillingPlan
): Promise<boolean> => {
  if (IS_FORMBRICKS_CLOUD) return billingPlan !== PROJECT_FEATURE_KEYS.FREE;
  return true;
};
