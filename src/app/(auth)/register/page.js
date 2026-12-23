import { AuthFrame } from "@/components/shared/AuthFrame";
import { RegisterForm } from "@/components/shared/RegisterForm";

export const metadata = {
  title: "Create an account",
  description: "CareSync registration interface preview.",
};

export default function RegisterPage() {
  return (
    <AuthFrame
      alternateHref="/login"
      alternateLabel="Log in"
      alternatePrompt="Already have an account?"
      description="Choose how you would like to use CareSync."
      eyebrow="Join CareSync"
      title="Create your account"
    >
      <RegisterForm />
    </AuthFrame>
  );
}
