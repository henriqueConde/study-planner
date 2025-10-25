import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "../../../utils/db";

const NewUser = async () => {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const syncUser = async () => {
    const match = await prisma.user.findUnique({
      where: {
        clerkId: user!.id,
      },
    });

    if (!match) {
      await prisma.user.create({
        data: {
          clerkId: user!.id,
          email: user!.emailAddresses[0].emailAddress,
          name: user!.firstName + " " + user!.lastName || "Anonymous User",
        },
      });
    }

    redirect("/");
  };

  await syncUser();
  return <div>...loading</div>;
};

export default NewUser;
