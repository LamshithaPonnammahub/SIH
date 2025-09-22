import { AppLayout } from "@/components/app-layout";
import { ProfileForm } from "@/components/profile/profile-form";

export default function ProfilePage() {
  return (
    <AppLayout showBackButton={true}>
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Your Profile
          </h1>
          <p className="text-muted-foreground">
            Manage your personal information and settings.
          </p>
        </div>
        <ProfileForm />
      </div>
    </AppLayout>
  );
}
