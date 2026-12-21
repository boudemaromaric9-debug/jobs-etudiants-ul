import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from "@/components/ui/command";
import { cn } from "@/lib/utils";

type ComboboxOption = { value: string; label: string; disabled?: boolean };
type ComboboxProps = {
  options: ComboboxOption[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
};
function Combobox({ options, value, onValueChange, placeholder = "Sélectionner…", searchPlaceholder = "Rechercher…",
  emptyText = "Aucun résultat.", disabled, id, className }: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const selected = options.find((option) => option.value === value);
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild>
      <Button id={id} type="button" variant="outline" role="combobox" aria-expanded={open} disabled={disabled}
        className={cn("w-full justify-between font-normal", className)}>
        <span className="truncate">{selected?.label ?? placeholder}</span><ChevronsUpDown aria-hidden="true" className="ml-2 size-4 shrink-0 opacity-50" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-48 p-0">
      <Command>
        <CommandInput placeholder={searchPlaceholder} />
        <CommandList>
          <CommandEmpty>{emptyText}</CommandEmpty>
          {options.map((option) => <CommandItem key={option.value} value={option.label} disabled={option.disabled}
            onSelect={() => { onValueChange(option.value); setOpen(false); }}>
            <Check aria-hidden="true" className={cn("mr-2 size-4", value === option.value ? "opacity-100" : "opacity-0")} />{option.label}
          </CommandItem>)}
        </CommandList>
      </Command>
    </PopoverContent>
  </Popover>;
}
export { Combobox };
export type { ComboboxOption, ComboboxProps };