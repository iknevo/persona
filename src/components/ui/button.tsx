import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "pixel-label inline-flex shrink-0 items-center justify-center gap-2 border-2 bg-clip-padding whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-6 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "pixel-press border-pixel-shadow bg-primary text-primary-foreground hover:brightness-110",
        outline: "pixel-press border-border bg-background text-foreground hover:bg-muted",
        destructive:
          "pixel-press border-pixel-shadow bg-destructive text-background hover:brightness-110",
        ghost: "border-transparent text-foreground hover:bg-muted",
      },
      size: {
        default: "h-10 px-4 text-lg",
        lg: "h-12 px-6 text-2xl",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
