import { auth } from "@clerk/nextjs/server";
import { prisma } from "./db";
import { Prisma } from "@prisma/client";

interface GetUserByClerkIdParams {
  select?: Prisma.UserSelect;
}

export const getUserByClerkId = async ({ select }: GetUserByClerkIdParams) => {
  const { userId } = await auth();

  const query: Prisma.UserFindUniqueOrThrowArgs = {
    where: {
      clerkId: userId!,
    },
    ...(select && { select }),
  };

  const user = await prisma.user.findUniqueOrThrow(query);

  return user;
};
