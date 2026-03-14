import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-base font-semibold ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-primary hover:bg-accent-hover rounded-full",
        primary:
          "bg-primary text-white hover:bg-accent hover:text-primary rounded-full",
        outline:
          "border border-accent bg-transparent text-accent hover:bg-accent hover:text-primary rounded-full",
      },
      size: {
        default: "h-[48px] px-6",
        md: "h-[48px] text-base px-6",
        lg: "h-[56px] px-8 text-sm tracking-[2px]",
        sm: "h-[40px] px-4 text-sm",
        icon: "h-[48px] w-[48px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
