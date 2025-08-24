import { TGetFilter } from "@/modules/api/v2/types/api-filter";
import { createHash } from "crypto";
import {
  ContactAttributeKeyFindManyArgs,
  ProjectTeamFindManyArgs,
  ResponseFindManyArgs,
  TeamFindManyArgs,
  UserFindManyArgs,
  WebhookFindManyArgs,
} from "@formbricks/database";

export const hashApiKey = (key: string): string => createHash("sha256").update(key).digest("hex");

export function pickCommonFilter<T extends TGetFilter>(params: T) {
  const { limit, skip, sortBy, order, startDate, endDate } = params;
  return { limit, skip, sortBy, order, startDate, endDate };
}

type HasFindMany =
  | WebhookFindManyArgs
  | ResponseFindManyArgs
  | TeamFindManyArgs
  | ProjectTeamFindManyArgs
  | UserFindManyArgs
  | ContactAttributeKeyFindManyArgs;

export function buildCommonFilterQuery<T extends HasFindMany>(query: T, params: TGetFilter): T {
  const { limit, skip, sortBy, order, startDate, endDate } = params || {};

  let filteredQuery = {
    ...query,
  };

  if (startDate) {
    filteredQuery = {
      ...filteredQuery,
      where: {
        ...filteredQuery.where,
        createdAt: {
          ...((filteredQuery.where?.createdAt as any) ?? {}),
          gte: startDate,
        },
      },
    };
  }

  if (endDate) {
    filteredQuery = {
      ...filteredQuery,
      where: {
        ...filteredQuery.where,
        createdAt: {
          ...((filteredQuery.where?.createdAt as any) ?? {}),
          lte: endDate,
        },
      },
    };
  }

  if (sortBy) {
    filteredQuery = {
      ...filteredQuery,
      orderBy: {
        [sortBy]: order,
      },
    };
  }

  if (limit) {
    filteredQuery = { ...filteredQuery, take: limit };
  }

  if (skip) {
    filteredQuery = { ...filteredQuery, skip };
  }

  return filteredQuery;
}
