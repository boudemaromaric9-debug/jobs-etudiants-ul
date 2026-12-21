import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const buttonGroupVariants = cva("flex w-fit items-stretch", {
  variants: {
    orientation: {
      horizontal: "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
      vertical: "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none",
    },
  },
  defaultVariants: { orientation: "horizontal" },
});
function ButtonGroup({ className, orientation = "horizontal", ...props }: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return <div role="group" data-slot="button-group" data-orientation={orientation}
    className={cn(buttonGroupVariants({ orientation }), className)} {...props} />;
}
function ButtonGroupText({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="button-group-text" className={cn("flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium", className)} {...props} />;
}
function ButtonGroupSeparator({ className, orientation = "vertical", ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator data-slot="button-group-separator" orientation={orientation}
    className={cn("relative self-stretch bg-border", className)} {...props} />;
}
export { ButtonGroup, ButtonGroupText, ButtonGroupSeparator, buttonGroupVariants };