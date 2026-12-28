// Shared input boxes. Looks only for now: they don't check anything yet.

// The look of every input box (48px tall, rounded, light border).
export const inputClass =
  "h-12 w-full min-w-0 rounded-xl border border-line bg-white px-3.5 text-[15px] outline-none focus:border-brand focus:ring-4 focus:ring-brand/20";

// React's normal <input> props (name, type, placeholder, ...) plus a label.
type TextFieldProps = React.ComponentProps<"input"> & {
  label: string;
};

// A label with an input box under it.
// Wrapping the input in <label> links the two: tapping the words
// puts the cursor in the box, and screen readers read the label out.
export function TextField({ label, ...inputProps }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-label">
      {label}
      <input className={`${inputClass} font-normal text-foreground`} {...inputProps} />
    </label>
  );
}

type PhoneFieldProps = React.ComponentProps<"input"> & {
  label?: string;
};

// Phone number box with a fixed "+234" in front (Nigeria's country code).
// The seller types only the rest of the number, e.g. 803 555 4417.
export function PhoneField({ label = "Phone number", ...inputProps }: PhoneFieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-label">
      {label}
      <span className="flex gap-2">
        <span className="flex h-12 flex-none items-center rounded-xl border border-line bg-field-muted px-3.5 text-[15px] text-foreground">
          +234
        </span>
        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          className={`${inputClass} flex-1 font-normal text-foreground`}
          {...inputProps}
        />
      </span>
    </label>
  );
}
