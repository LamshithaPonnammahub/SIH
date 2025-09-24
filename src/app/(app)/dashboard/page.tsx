
import { AppLayout } from "@/components/app-layout";
import { MoodChart } from "@/components/dashboard/mood-chart";
import { WellnessReminders } from "@/components/dashboard/wellness-reminders";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Your Wellness Dashboard
          </h1>
          <p className="text-muted-foreground">
            A look into your recent mood and well-being.
          </p>
        </div>

        <Suspense fallback={<Skeleton className="h-[400px] w-full rounded-xl" />}>
          <MoodChart />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-[200px] w-full rounded-xl" />}>
          <WellnessReminders />
        </Suspense>
      </div>
    </AppLayout>
  );
}
