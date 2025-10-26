import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "../../../utils/db";

const NewUser = async () => {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const syncUser = async () => {
    const email = user!.emailAddresses[0].emailAddress;
    const name =
      `${user!.firstName || ""} ${user!.lastName || ""}`.trim() ||
      "Anonymous User";

    // Check if user exists by clerkId or email
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ clerkId: user!.id }, { email: email }],
      },
    });

    if (!existingUser) {
      try {
        await prisma.user.create({
          data: {
            clerkId: user!.id,
            email: email,
            name: name,
          },
        });
      } catch (error) {
        // If there's a conflict (e.g., email already exists), just redirect
        console.log("User already exists or conflict occurred, ", error);
      }
    }

    redirect("/");
  };

  await syncUser();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: "16px",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #3498db",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
      <p>Loading...</p>
    </div>
  );
};

export default NewUser;
