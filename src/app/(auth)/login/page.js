import { AuthFrame } from "@/components/shared/AuthFrame";
import { LoginForm } from "@/components/shared/LoginForm";

export const metadata = {
  title: "Log in",
  description: "Sign in to your CareSync account.",
};

export default function LoginPage() {
  return (
    <AuthFrame
      alternateHref="/register"
      alternateLabel="Create an account"
      alternatePrompt="New to CareSync?"
      description="Log in to continue to your CareSync account."
      eyebrow="Welcome back"
      title="Log in to CareSync"
    >
      <LoginForm />
    </AuthFrame>
  );
}
