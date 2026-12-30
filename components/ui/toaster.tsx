"use client";

import { useTheme } from "next-themes";
import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <SonnerToaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="bottom-center"
      closeButton
      toastOptions={{
        style: {
          borderRadius: "var(--site-radius-control)",
          background: "var(--site-action)",
          border: "none",
          color: "var(--site-on-action)",
          fontSize: "1rem",
          boxShadow: "none",
        },
      }}
    />
  );
}
