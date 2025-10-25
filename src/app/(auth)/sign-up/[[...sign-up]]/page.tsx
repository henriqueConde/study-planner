import { SignUp } from "@clerk/nextjs";

const SignUpPage = () => {
  return (
    <div className="h-[calc(100vh-60px)] w-full flex items-center justify-center">
      <SignUp
        afterSignOutUrl={"/new-user"}
        forceRedirectUrl={"/new-user"}
        signInUrl="/sign-in"
      />
    </div>
  );
};

export default SignUpPage;
