import Link from "next/link";
import { PrimaryLink, SecondaryLink } from "@/components/button-link";
import {
  BadgeIcon,
  BagIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/icons";

// A1 Welcome: the first screen people see.
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-6 px-5 pt-4 pb-6">
      {/* Header row: wordmark */}
      <div className="flex h-11 items-center">
        <span className="font-heading text-xl font-bold">Manuel</span>
      </div>

      {/* Shield, heading and promise line */}
      <div className="flex flex-col gap-3.5 pt-3">
        <div className="flex size-16 items-center justify-center rounded-[18px] bg-brand text-white">
          <ShieldCheckIcon className="size-8" />
        </div>
        <h1 className="font-heading text-[28px] leading-[1.1] font-bold">
          Buy and sell online without the trust problem
        </h1>
        <p className="leading-normal text-muted">
          A licensed bank partner holds the money until the buyer receives
          their order.
        </p>
      </div>

      {/* Three benefit rows */}
      <ul className="flex flex-col gap-3.5 text-[15px]">
        <li className="flex items-center gap-3">
          <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-amber-tint text-amber-ink">
            <BagIcon className="size-[18px]" />
          </span>
          <span>
            <strong className="font-semibold">Buyers:</strong> pay into
            protection, with a dispute button if it goes wrong
          </span>
        </li>
        <li className="flex items-center gap-3">
          <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-tint text-brand">
            <TruckIcon className="size-[18px]" />
          </span>
          <span>
            <strong className="font-semibold">Sellers:</strong> ship only when
            payment is confirmed. No fake alerts
          </span>
        </li>
        <li className="flex items-center gap-3">
          <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-tint text-brand">
            <BadgeIcon className="size-[18px]" />
          </span>
          <span>Every deal builds a record that others can trust</span>
        </li>
      </ul>

      {/* Buttons, pushed to the bottom by mt-auto */}
      <div className="mt-auto flex flex-col items-center gap-2.5">
        <PrimaryLink href="/signup">I&apos;m selling: create account</PrimaryLink>
        {/* The buyer request screen (B1) comes in Phase 6, so this goes nowhere yet */}
        <SecondaryLink href="#">I&apos;m buying: request a protected deal</SecondaryLink>
        <p className="mt-1.5 text-sm text-muted">
          Have an account?{" "}
          <Link href="/login" className="font-semibold text-brand hover:text-brand-dark">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
