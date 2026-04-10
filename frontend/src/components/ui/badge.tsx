import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 uppercase tracking-wider",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-white shadow-lg shadow-primary/20",
        secondary:
          "border-transparent bg-secondary text-white",
        destructive:
          "border-transparent bg-red-500 text-white shadow-lg shadow-red-500/20",
        outline: "text-slate-400 border-card-border",
        success: "border-transparent bg-green-500 text-white shadow-lg shadow-green-500/20",
        ghost: "border-transparent bg-white/5 text-slate-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
