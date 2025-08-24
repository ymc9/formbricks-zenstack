import { buildCommonFilterQuery, pickCommonFilter } from "@/modules/api/v2/management/lib/utils";
import { TGetTeamsFilter } from "@/modules/api/v2/organizations/[organizationId]/teams/types/teams";
import { TeamFindManyArgs } from "@formbricks/database";

export const getTeamsQuery = (organizationId: string, params?: TGetTeamsFilter) => {
  let query: TeamFindManyArgs = {
    where: {
      organizationId,
    },
  };

  if (!params) return query;

  const baseFilter = pickCommonFilter(params);

  if (baseFilter) {
    query = buildCommonFilterQuery<TeamFindManyArgs>(query, baseFilter);
  }

  return query;
};
