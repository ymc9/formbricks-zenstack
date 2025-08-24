import { TGetContactAttributeKeysFilter } from "@/modules/api/v2/management/contact-attribute-keys/types/contact-attribute-keys";
import { buildCommonFilterQuery, pickCommonFilter } from "@/modules/api/v2/management/lib/utils";
import { ContactAttributeKeyFindManyArgs } from "@formbricks/database";

export const getContactAttributeKeysQuery = (
  environmentIds: string[],
  params?: TGetContactAttributeKeysFilter
): ContactAttributeKeyFindManyArgs => {
  let query: ContactAttributeKeyFindManyArgs = {
    where: {
      environmentId: {
        in: environmentIds,
      },
    },
  };

  if (!params) return query;

  const baseFilter = pickCommonFilter(params);

  if (baseFilter) {
    query = buildCommonFilterQuery<ContactAttributeKeyFindManyArgs>(query, baseFilter);
  }

  return query;
};
