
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
    if (auth.loading) {
      return; 
    }

    if (!auth.isAuthenticated) {
      router.replace("/");
      return;
    }

    if (auth.onboardingComplete) {
      if (pathname === "/onboarding") {
        router.replace("/dashboard");
        return;
      }
    } else {
      if (pathname !== "/onboarding") {
        router.replace("/onboarding");
        return;
      }
    }
    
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
    <div className="flex min-h-screen w-full flex-col bg-background relative">
      <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: "url('/calm-bg.svg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="relative z-10 flex flex-col min-h-screen">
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
    </div>
  );
}
