import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Le rouge (variant "default") est réservé à l'action principale :
 * un seul bouton rouge par écran, celui qui fait avancer le dossier.
 * Le bouton de l'en-tête, visible partout, est donc à l'encre ("secondary").
 */
const buttonVariants = cva(
  "t-bouton inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-base transition-[background-color,color,transform] duration-150 disabled:pointer-events-none disabled:opacity-55 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-cavalier text-white hover:bg-cavalier-fonce active:translate-y-px",
        secondary:
          "bg-encre text-fiche-blanc hover:bg-encre/85 active:translate-y-px",
        outline:
          "border-[1.5px] border-encre bg-transparent text-encre hover:bg-encre hover:text-fiche-blanc active:translate-y-px",
        ghost: "text-encre hover:bg-encre/10",
        link: "h-auto px-0 text-encre underline decoration-cavalier decoration-2 underline-offset-4 hover:text-cavalier-fonce",
        destructive: "bg-erreur text-white hover:bg-erreur/90",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-[3.25rem] px-7 text-[1.0625rem]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
