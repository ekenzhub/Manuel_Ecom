import Link from "next/link";

// Shared buttons used on every screen.
// They are links for now: they take you to another page.
// Later, form screens will use a real <button> with the same look.

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
};

const shared =
  "flex w-full items-center justify-center rounded-[14px] px-4 text-base font-semibold";

// Main green button (54px tall in the design)
export function PrimaryLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${shared} h-[54px] bg-brand text-white hover:bg-brand-dark`}
    >
      {children}
    </Link>
  );
}

// White button with a border (52px tall in the design)
export function SecondaryLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${shared} h-[52px] border border-line bg-white text-foreground hover:border-brand`}
    >
      {children}
    </Link>
  );
}
