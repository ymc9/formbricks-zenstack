import { ActionClass, Prisma } from "@formbricks/database";
import { prisma } from "@formbricks/database";
import { TActionClassInput } from "@formbricks/types/action-classes";
import { DatabaseError } from "@formbricks/types/errors";

export const createActionClass = async (
  environmentId: string,
  actionClass: TActionClassInput
): Promise<ActionClass> => {
  const { environmentId: _, ...actionClassInput } = actionClass;

  try {
    const actionClassPrisma = await prisma.actionClass.create({
      data: {
        ...actionClassInput,
        environment: { connect: { id: environmentId } },
        key: actionClassInput.type === "code" ? actionClassInput.key : undefined,
        noCodeConfig:
          actionClassInput.type === "noCode"
            ? actionClassInput.noCodeConfig === null
              ? undefined
              : actionClassInput.noCodeConfig
            : undefined,
      },
    });

    return actionClassPrisma;
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError
      // ZEN_TODO: error
      // && error.code === PrismaErrorType.UniqueConstraintViolation
    ) {
      // ZEN_TODO: error
      throw new DatabaseError("message");
      // throw new DatabaseError(
      //   `Action with ${error.meta?.target?.[0]} ${actionClass[error.meta?.target?.[0]]} already exists`
      // );
    }

    throw new DatabaseError(`Database error when creating an action for environment ${environmentId}`);
  }
};
