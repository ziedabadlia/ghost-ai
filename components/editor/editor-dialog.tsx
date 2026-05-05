"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface EditorDialogProps {
  /** ReactElement that opens the dialog when clicked. */
  trigger?: React.ReactElement;
  /** Dialog heading shown at the top. */
  title: string;
  /** Optional supporting text below the title. */
  description?: string;
  /** Body content rendered inside the dialog. */
  children?: React.ReactNode;
  /** Action buttons rendered in the dialog footer. */
  footerActions?: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Called when the dialog requests a state change. */
  onOpenChange?: (open: boolean) => void;
}

export function EditorDialog({
  trigger,
  title,
  description,
  children,
  footerActions,
  open,
  onOpenChange,
}: EditorDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger} />}

      <DialogContent
        className="rounded-3xl bg-elevated border border-border-default max-w-md w-full"
        showCloseButton
      >
        <DialogHeader>
          <DialogTitle className="text-text-primary">{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-text-muted">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        {children && <div className="py-2">{children}</div>}

        {footerActions && (
          <DialogFooter className="border-border-default">
            {footerActions}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
