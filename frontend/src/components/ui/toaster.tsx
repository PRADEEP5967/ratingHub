"use client";

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";
import { useToastStore } from "@/store/toastStore";
import { useEffect, useState } from "react";

export function Toaster() {
  const { toasts } = useToastStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Don't render on the server to avoid hydration mismatch
  if (!isClient) {
    return null;
  }

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, variant, style, duration, ...props }) {
        return (
          <Toast key={id} variant={variant} style={style} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}