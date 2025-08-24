"use server";

import "server-only";
import { validateInputs } from "@/lib/utils/validate";
import { cache as reactCache } from "react";
import { ActionClassSelect, prisma } from "@formbricks/database";
import { TActionClass } from "@formbricks/types/action-classes";
import { ZId } from "@formbricks/types/common";
import { DatabaseError } from "@formbricks/types/errors";

const selectActionClass = {
  id: true,
  createdAt: true,
  updatedAt: true,
  name: true,
  description: true,
  type: true,
  key: true,
  noCodeConfig: true,
  environmentId: true,
} satisfies ActionClassSelect;

export const getActionClasses = reactCache(async (environmentIds: string[]): Promise<TActionClass[]> => {
  validateInputs([environmentIds, ZId.array()]);

  try {
    // ZEN_TODO: json value
    return (await prisma.actionClass.findMany({
      where: {
        environmentId: { in: environmentIds },
      },
      select: selectActionClass,
      orderBy: {
        createdAt: "asc",
      },
    })) as any;
  } catch (error) {
    throw new DatabaseError(`Database error when fetching actions for environment ${environmentIds}`);
  }
});
