import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <div className="h-[calc(100vh-60px)] w-full flex items-center justify-center">
      <SignIn
        afterSignOutUrl={"/new-user"}
        forceRedirectUrl={"/new-user"}
        signUpUrl="/sign-up"
      />
    </div>
  );
};

export default SignInPage;
