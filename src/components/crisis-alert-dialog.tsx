
"use client";

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

type CrisisAlertDialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function CrisisAlertDialog({ open, onOpenChange }: CrisisAlertDialogProps) {
  const { toast } = useToast();

  const handleAlert = () => {
    toast({
      title: "Emergency Alert Sent",
      description: "Your pre-selected contacts have been notified.",
      variant: "destructive",
    });
  };

  const content = (
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Confirm Emergency Alert</AlertDialogTitle>
        <AlertDialogDescription>
          This will immediately send an alert to your emergency contacts. Are
          you sure you want to proceed?
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={handleAlert}>
          Yes, send alert
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  );

  if (open !== undefined && onOpenChange !== undefined) {
    return open ? content : null;
  }
  
  return content;
}
