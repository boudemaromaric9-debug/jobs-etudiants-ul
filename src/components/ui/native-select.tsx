import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default";
  wrapperClassName?: string;
};
function NativeSelect({ className, wrapperClassName, size = "default", ...props }: NativeSelectProps) {
  return <div data-slot="native-select-wrapper" data-size={size} className={cn("relative inline-flex w-full has-[select:disabled]:opacity-50", wrapperClassName)}>
    <select data-slot="native-select" data-size={size}
      className={cn("w-full min-w-0 appearance-none rounded-lg border border-input bg-background py-1 pr-8 pl-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed aria-invalid:border-destructive",
        size === "sm" ? "h-7" : "h-9", className)} {...props} />
    <ChevronDown aria-hidden="true" data-slot="native-select-icon" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
  </div>;
}
function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />;
}
function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}
export { NativeSelect, NativeSelectOption, NativeSelectOptGroup };
export type { NativeSelectProps };