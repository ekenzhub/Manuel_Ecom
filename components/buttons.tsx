import Link from "next/link";

// Shared buttons used on every screen.
// - PrimaryLink / SecondaryLink: look like buttons, but take you to another page.
// - PrimaryButton: a real <button>, for forms (e.g. "Send code").

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
};

// React's normal <button> props (type, onClick, disabled, ...) are all allowed.
type ButtonProps = React.ComponentProps<"button">;

const shared =
  "flex w-full items-center justify-center rounded-[14px] px-4 text-base font-semibold";

const primary = `${shared} h-[54px] bg-brand text-white hover:bg-brand-dark disabled:opacity-50`;
const secondary = `${shared} h-[52px] border border-line bg-white text-foreground hover:border-brand`;

// Main green button link (54px tall in the design)
export function PrimaryLink({ href, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={primary}>
      {children}
    </Link>
  );
}

// White button link with a border (52px tall in the design)
export function SecondaryLink({ href, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={secondary}>
      {children}
    </Link>
  );
}

// Main green button for forms. Defaults to type="button" so it does
// nothing until you give it a job (you'll do that when you add the logic).
export function PrimaryButton({ type = "button", children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={primary} {...rest}>
      {children}
    </button>
  );
}
