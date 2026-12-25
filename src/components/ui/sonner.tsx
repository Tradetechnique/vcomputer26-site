"use client";

import { Toaster as SonnerPrimitive, type ToasterProps } from "sonner";

/** Notifications : une petite fiche blanche qui se pose en haut de l'écran. */
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <SonnerPrimitive
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:rounded-md group-[.toaster]:border group-[.toaster]:border-encre/25 group-[.toaster]:bg-fiche-blanc group-[.toaster]:font-sans group-[.toaster]:text-base group-[.toaster]:text-encre group-[.toaster]:shadow-papier",
          title: "group-[.toast]:font-bold",
          description: "group-[.toast]:text-encre/80",
          actionButton:
            "group-[.toast]:bg-cavalier group-[.toast]:text-white",
          cancelButton: "group-[.toast]:bg-encre/10 group-[.toast]:text-encre",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
