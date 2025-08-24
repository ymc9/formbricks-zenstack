import { buildCommonFilterQuery, pickCommonFilter } from "@/modules/api/v2/management/lib/utils";
import { TGetResponsesFilter } from "@/modules/api/v2/management/responses/types/responses";
import { ResponseFindManyArgs } from "@formbricks/database";

export const getResponsesQuery = (environmentIds: string[], params?: TGetResponsesFilter) => {
  let query: ResponseFindManyArgs = {
    where: {
      survey: {
        environmentId: { in: environmentIds },
      },
    },
  };

  if (!params) return query;

  const { surveyId, contactId } = params || {};

  if (surveyId) {
    query = {
      ...query,
      where: {
        ...query.where,
        surveyId,
      },
    };
  }

  if (contactId) {
    query = {
      ...query,
      where: {
        ...query.where,
        contactId,
      },
    };
  }

  const baseFilter = pickCommonFilter(params);

  if (baseFilter) {
    query = buildCommonFilterQuery<ResponseFindManyArgs>(query, baseFilter);
  }

  return query;
};
