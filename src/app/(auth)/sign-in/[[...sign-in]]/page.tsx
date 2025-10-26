import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <div
      style={{
        height: "calc(100vh - 60px)",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <SignIn
        afterSignOutUrl={"/new-user"}
        forceRedirectUrl={"/new-user"}
        signUpUrl="/sign-up"
      />
    </div>
  );
};

export default SignInPage;
