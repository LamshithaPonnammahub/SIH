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
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Give auth a moment to load from localStorage
    const timer = setTimeout(() => {
      if (!auth.isAuthenticated) {
        router.replace("/");
        // No need to continue, will redirect.
        return;
      }

      if (auth.onboardingComplete) {
        // If onboarding is done, but they are on the onboarding page, send them to dashboard
        if (pathname === "/onboarding") {
          router.replace("/dashboard");
          return;
        }
      } else {
        // If onboarding is NOT done, they MUST be on the onboarding page.
        if (pathname !== "/onboarding") {
          router.replace("/onboarding");
          return;
        }
      }
      
      // If we've reached here, the user is authenticated and on the correct page.
      setIsCheckingAuth(false);
      
    }, 100); // A small delay to ensure auth state is initialized

    return () => clearTimeout(timer);

  }, [auth.isAuthenticated, auth.onboardingComplete, router, pathname]);

  if (isCheckingAuth) {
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
