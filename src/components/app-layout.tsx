"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { AppHeader } from "./app-header";
import { Button } from "./ui/button";
import { MessageCircle } from "lucide-react";
import { BackButton } from "./back-button";

export function AppLayout({
  children,
  showBackButton = false,
}: {
  children: React.ReactNode;
  showBackButton?: boolean;
}) {
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // This effect handles redirection logic based on auth and onboarding state.
    // It waits until the auth state is no longer loading before making decisions.
    if (auth.loading) {
      return; // Wait until auth state is loaded from localStorage
    }

    if (!auth.isAuthenticated) {
      // If user is not authenticated, they should be on the login page.
      // The login/signup pages don't use AppLayout, but this is a safeguard.
      router.replace("/");
      return;
    }

    if (auth.onboardingComplete) {
      // If onboarding is complete, but they are trying to access the onboarding page,
      // redirect them to the dashboard.
      if (pathname === "/onboarding") {
        router.replace("/dashboard");
        return;
      }
    } else {
      // If onboarding is NOT complete, they MUST be on the onboarding page.
      // Redirect them if they try to access any other page.
      if (pathname !== "/onboarding") {
        router.replace("/onboarding");
        return;
      }
    }
    
    // If all checks pass, the user is authorized to see the current page.
    // We can now show the page content.
    setIsReady(true);

  }, [auth.isAuthenticated, auth.onboardingComplete, auth.loading, router, pathname]);

  if (!isReady || auth.loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }
  
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="mx-auto max-w-7xl">
          {showBackButton && <BackButton />}
          {children}
        </div>
      </main>
      <div className="fixed bottom-6 right-6 z-50">
        <Button asChild size="icon" className="h-14 w-14 rounded-full shadow-lg">
          <Link href="/chat" aria-label="Open chat assistant">
            <MessageCircle className="h-7 w-7" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
