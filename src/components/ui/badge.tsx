import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/** Petite mention imprimée : catégorie, outil, état. Jamais de couleur de fiche. */
const badgeVariants = cva(
  "t-label inline-flex items-center rounded-sm border px-2 py-1",
  {
    variants: {
      variant: {
        default: "border-encre/30 bg-fiche-blanc text-encre",
        secondary: "border-encre bg-encre text-fiche-blanc",
        outline: "border-encre/35 bg-transparent text-encre",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
