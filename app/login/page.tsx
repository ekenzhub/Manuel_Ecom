import type { Metadata } from "next";
import Link from "next/link";
import { PrimaryButton } from "@/components/buttons";
import { PhoneField } from "@/components/fields";
import { LockIcon } from "@/components/icons";
import { ScreenHeader } from "@/components/screen-header";

export const metadata: Metadata = {
  title: "Log in · Manuel",
};

// Log in, version one: phone number + SMS code (no passcode yet).
// The design's passcode box and "Forgot passcode?" link come back
// when we build A4 (Create a passcode) in a later phase.
// Looks only: "Send code" does nothing yet.
export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-[22px] px-5 pt-4 pb-6">
      <ScreenHeader backHref="/" />

      {/* Heading */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-heading text-[28px] leading-[1.15] font-bold">
          Welcome back
        </h1>
        <p className="text-[15px] leading-[1.45] text-muted">
          Log in with your phone number. We&apos;ll send you a code by SMS.
        </p>
      </div>

      <form className="flex flex-1 flex-col gap-[22px]">
        <PhoneField name="phone" placeholder="803 555 4417" />

        {/* Reassurance note with a lock icon */}
        <div className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-muted">
          <LockIcon className="mt-px size-[18px] flex-none text-brand" />
          <span>The code confirms it&apos;s really you. Never share it with anyone.</span>
        </div>

        {/* Bottom: button and sign-up link */}
        <div className="mt-auto flex flex-col items-center gap-3.5">
          <PrimaryButton>Send code</PrimaryButton>
          <p className="text-sm text-muted">
            New to Manuel?{" "}
            <Link href="/signup" className="font-semibold text-brand hover:text-brand-dark">
              Create an account
            </Link>
          </p>
        </div>
      </form>
    </main>
  );
}
