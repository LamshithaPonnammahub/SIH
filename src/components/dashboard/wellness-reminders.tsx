"use client";

import { useState, useTransition, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { generateWellnessReminder } from "@/ai/flows/personalized-wellness-reminders";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

export function WellnessReminders() {
  const { user } = useAuth();
  const [reminder, setReminder] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const fetchReminder = () => {
    startTransition(async () => {
      const result = await generateWellnessReminder({
        studentName: user?.name || "student",
        mood: "feeling a bit stressed", // This could be dynamic in a real app
        recentActivity: "studying for exams", // This too
      });
      setReminder(result.reminder);
    });
  };

  useEffect(() => {
    if (!reminder) {
      fetchReminder();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reminder]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle>Your Daily Reminder</CardTitle>
        </div>
        <Button variant="outline" size="sm" onClick={fetchReminder} disabled={isPending}>
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          New Reminder
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed bg-accent/50 p-4 text-center">
          {isPending && !reminder ? (
            <div className="flex items-center text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating your reminder...
            </div>
          ) : (
            <p className="text-lg font-medium text-accent-foreground">
              {reminder || "Click 'New Reminder' to get your personalized tip."}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
