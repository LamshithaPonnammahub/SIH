"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const goals = [
  { id: "stress", label: "Manage Stress" },
  { id: "anxiety", label: "Reduce Anxiety" },
  { id: "mood", label: "Improve Mood" },
  { id: "habits", label: "Build Healthy Habits" },
  { id: "support", label: "Find Support" },
  { id: "other", label: "Other" },
];

const onboardingFormSchema = z.object({
  major: z.string().min(2, "Major must be at least 2 characters."),
  yearOfStudy: z.enum(["Freshman", "Sophomore", "Junior", "Senior", "Graduate"]),
  livingSituation: z.enum(["On-Campus", "Off-Campus"]),
  mainGoals: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one goal.",
  }),
  emergencyContactName: z.string().min(2, "Name must be at least 2 characters."),
  emergencyContactPhone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number."),
  enableFingerprint: z.boolean().default(false),
});

type OnboardingFormValues = z.infer<typeof onboardingFormSchema>;

export function OnboardingForm() {
  const router = useRouter();
  const { completeOnboarding } = useAuth();
  const { toast } = useToast();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingFormSchema),
    defaultValues: {
      major: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      enableFingerprint: false,
      mainGoals: [],
    },
  });

  function onSubmit(data: OnboardingFormValues) {
    console.log("Onboarding data:", data); // In a real app, save this to the backend
    toast({
      title: "Profile setup complete!",
      description: "You're all set to begin your wellness journey.",
    });
    completeOnboarding();
    router.push("/dashboard");
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Tell Us About Yourself</CardTitle>
            <CardDescription>This helps us personalize your experience.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="major"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Major</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Psychology" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="yearOfStudy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year of Study</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your year" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Freshman">Freshman</SelectItem>
                          <SelectItem value="Sophomore">Sophomore</SelectItem>
                          <SelectItem value="Junior">Junior</SelectItem>
                          <SelectItem value="Senior">Senior</SelectItem>
                          <SelectItem value="Graduate">Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="livingSituation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Living Situation</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your living situation" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="On-Campus">On-Campus (Dorm, University Apartments)</SelectItem>
                        <SelectItem value="Off-Campus">Off-Campus (Apartment, House)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mainGoals"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">What are your main goals?</FormLabel>
                      <FormDescription>
                        Select what you hope to achieve with Wellwisher AI.
                      </FormDescription>
                    </div>
                    {goals.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="mainGoals"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>

          <CardHeader>
            <CardTitle>Emergency & Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4 rounded-md border p-4">
              <h3 className="font-medium">Emergency Contact</h3>
              <FormField
                control={form.control}
                name="emergencyContactName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Mom, Dad, Friend" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="emergencyContactPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Phone</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+1234567890" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="space-y-4 rounded-md border p-4">
              <h3 className="font-medium">Privacy Settings</h3>
              <FormField
                control={form.control}
                name="enableFingerprint"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between">
                    <div className="space-y-0.5">
                      <FormLabel>Enable Biometric Lock</FormLabel>
                      <FormDescription>
                        Secure your app with your device's fingerprint or face ID.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              Complete Setup
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
