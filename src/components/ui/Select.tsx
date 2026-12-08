import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';

type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectProps = {
  value?: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
};

function Select({
  value,
  onValueChange,
  onBlur,
  options,
  placeholder = 'Select an option',
  disabled = false,
  name,
  id,
}: SelectProps) {
  return (
    <SelectPrimitive.Root
      value={value || undefined}
      onValueChange={onValueChange}
      onOpenChange={(open) => {
        if (!open) {
          onBlur?.();
        }
      }}
      disabled={disabled}
      name={name}
    >
      <SelectPrimitive.Trigger
        id={id}
        className="border-border bg-surface text-foreground hover:border-primary/50 focus-visible:border-primary focus-visible:ring-primary/20 data-[placeholder]:text-muted-foreground data-[state=open]:border-primary/60 flex h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 text-sm shadow-sm transition-colors duration-150 outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <SelectPrimitive.Value placeholder={placeholder} />

        <SelectPrimitive.Icon>
          <ChevronDown size={18} className="text-muted-foreground shrink-0" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          avoidCollisions
          collisionPadding={12}
          className="border-border bg-surface text-foreground z-50 max-h-60 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border p-1.5 shadow-xl shadow-black/10 outline-none"
        >
          <SelectPrimitive.ScrollUpButton className="text-muted-foreground flex items-center justify-center py-1.5">
            <ChevronUp size={16} />
          </SelectPrimitive.ScrollUpButton>

          <SelectPrimitive.Viewport className="scrollbar-thin">
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className="data-[highlighted]:bg-secondary/60 data-[highlighted]:text-foreground data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground relative flex cursor-pointer items-center rounded-lg py-2.5 pr-9 pl-3 text-sm transition-colors duration-100 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-40"
              >
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>

                <span className="absolute right-3 flex items-center justify-center">
                  <SelectPrimitive.ItemIndicator>
                    <Check size={16} />
                  </SelectPrimitive.ItemIndicator>
                </span>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>

          <SelectPrimitive.ScrollDownButton className="text-muted-foreground flex items-center justify-center py-1.5">
            <ChevronDown size={16} />
          </SelectPrimitive.ScrollDownButton>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

export default Select;
