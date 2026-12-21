import * as React from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

function Spinner({ className, "aria-label": label = "Chargement", ...props }: React.ComponentProps<typeof LoaderCircle>) {
  return <LoaderCircle data-slot="spinner" role="status" aria-label={label}
    className={cn("size-4 animate-spin motion-reduce:animate-none", className)} {...props} />;
}
export { Spinner };