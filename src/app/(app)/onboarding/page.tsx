
import { AppLayout } from "@/components/app-layout";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";

export default function OnboardingPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Welcome to Wellwisher AI
          </h1>
          <p className="text-muted-foreground">
            Let&apos;s set up your profile to personalize your experience.
          </p>
        </div>
        <OnboardingForm />
      </div>
    </AppLayout>
  );
}
