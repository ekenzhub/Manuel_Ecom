// A row of single-digit boxes for codes (6 for the SMS code, 4 later for delivery).
// Looks only for now: jumping to the next box, pasting a whole code and
// checking it are logic you'll add later.

type CodeBoxesProps = {
  length: number;
  label: string; // read out by screen readers, e.g. "Verification code"
  name?: string;
};

export function CodeBoxes({ length, label, name = "code" }: CodeBoxesProps) {
  // Make a list [0, 1, 2, ...] with one number per box.
  const boxes = Array.from({ length }, (_, i) => i);

  return (
    <fieldset>
      {/* sr-only: hidden on screen, but screen readers still read it */}
      <legend className="sr-only">{label}</legend>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }}>
        {boxes.map((i) => (
          <input
            key={i}
            name={`${name}-${i + 1}`}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={1}
            aria-label={`Digit ${i + 1}`}
            // placeholder=" " lets the CSS tell empty boxes from filled ones:
            // empty boxes have a grey border, filled boxes turn green.
            placeholder=" "
            className="h-[58px] min-w-0 rounded-xl border-2 border-line bg-white text-center font-heading text-2xl font-bold outline-none focus:border-brand not-placeholder-shown:border-brand"
          />
        ))}
      </div>
    </fieldset>
  );
}
