
"use client";

import {
  AlertDialog,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";
import { CrisisAlertDialog } from "./crisis-alert-dialog";

export function PanicAlert() {

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="gap-2">
          <ShieldAlert className="h-5 w-5" />
          <span className="hidden sm:inline">Panic Alert</span>
        </Button>
      </AlertDialogTrigger>
      <CrisisAlertDialog />
    </AlertDialog>
  );
}
