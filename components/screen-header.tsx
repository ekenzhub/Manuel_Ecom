import Link from "next/link";
import { ChevronLeftIcon } from "@/components/icons";

// The header row on every screen after Welcome:
// back arrow (left), "Manuel" wordmark (centre), empty space (right).
// The empty spaces keep the wordmark exactly in the middle.
// Leave out backHref on screens with nowhere to go back to (e.g. A7).
// Later screens can put a role chip ("Seller view") on the right.

type ScreenHeaderProps = {
  backHref?: string;
  right?: React.ReactNode;
};

export function ScreenHeader({ backHref, right }: ScreenHeaderProps) {
  return (
    <div className="flex h-11 items-center justify-between">
      {backHref ? (
        <Link
          href={backHref}
          aria-label="Back"
          className="-ml-2.5 flex size-11 items-center justify-center text-foreground"
        >
          <ChevronLeftIcon className="size-[22px]" />
        </Link>
      ) : (
        <span className="w-11" />
      )}
      <span className="font-heading text-xl font-bold">Manuel</span>
      <span className="flex min-w-11 justify-end">{right}</span>
    </div>
  );
}
