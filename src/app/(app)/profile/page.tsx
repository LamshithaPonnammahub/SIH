import { AppLayout } from "@/components/app-layout";
import { ProfileForm } from "@/components/profile/profile-form";

export default function ProfilePage() {
  return (
    <AppLayout showBackButton>
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Manage Your Profile
          </h1>
          <p className="text-muted-foreground">
            Keep your personal details and settings up to date.
          </p>
        </div>
        <ProfileForm />
      </div>
    </AppLayout>
  );
}
