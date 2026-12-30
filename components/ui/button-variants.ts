import { cva, type VariantProps } from "class-variance-authority"

/**
 * One solid button per screen part; everything beside it is outlined or plain.
 * Focus comes from the global ring in globals.css.
 */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-control border-2 font-semibold select-none transition-colors duration-150 ease-standard disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:bg-primary/85",
        outline:
          "border-primary bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:bg-surface-sunken hover:text-foreground",
      },
      size: {
        default: "min-h-11 px-4 py-2",
        lg: "min-h-12 px-6 py-2",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
