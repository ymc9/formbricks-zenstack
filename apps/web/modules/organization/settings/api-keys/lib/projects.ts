import { TOrganizationProject } from "@/modules/organization/settings/api-keys/types/api-keys";
import { cache as reactCache } from "react";
import { Prisma } from "@formbricks/database";
import { prisma } from "@formbricks/database";
import { DatabaseError } from "@formbricks/types/errors";

export const getProjectsByOrganizationId = reactCache(
  async (organizationId: string): Promise<TOrganizationProject[]> => {
    try {
      const projects = await prisma.project.findMany({
        where: {
          organizationId,
        },
        select: {
          id: true,
          environments: true,
          name: true,
        },
      });

      return projects;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new DatabaseError(error.message);
      }

      throw error;
    }
  }
);
