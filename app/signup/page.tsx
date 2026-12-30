import type { Metadata } from "next";
import Link from "next/link";
import { PrimaryButton } from "@/components/buttons";
import { PhoneField, TextField } from "@/components/fields";
import { ScreenHeader } from "@/components/screen-header";
import {sendCode} from "./action";
export const metadata: Metadata = {
  title: "Create your seller account · Manuel",
};

// A2 Create your seller account. Looks only: "Send code" does nothing yet.
export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-5 px-5 pt-4 pb-6">
      <ScreenHeader backHref="/" />

      {/* Heading */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-heading text-[28px] leading-[1.15] font-bold">
          Create your seller account
        </h1>
        <p className="text-[15px] leading-[1.45] text-muted">
          We&apos;ll send a code to confirm your phone number. No email needed.
        </p>
      </div>

      {/* The form. flex-1 lets it fill the screen so the button sits at the bottom. */}
      <form action={sendCode} className="flex flex-1 flex-col gap-5">
        <div className="flex flex-col gap-3.5">
          <TextField label="Your full name" name="fullName" autoComplete="name" />
          <TextField
            label="Business name (what buyers know you as)"
            name="businessName"
            autoComplete="organization"
          />
          <PhoneField name="phone" placeholder="803 555 4417" />
        </div>

        {/* Agree to the rules */}
        <label className="flex items-start gap-2.5 text-sm leading-[1.45] text-label">
          <input
            type="checkbox"
            name="agreed"
            className="mt-px size-5 flex-none accent-brand"
          />
          <span>
            I agree to Manuel&apos;s{" "}
            <a href="#" className="text-brand hover:text-brand-dark">Terms</a>,{" "}
            <a href="#" className="text-brand hover:text-brand-dark">Dispute policy</a> and{" "}
            <a href="#" className="text-brand hover:text-brand-dark">Privacy notice</a>.
          </span>
        </label>

        {/* Bottom: button and log in link */}
        <div className="mt-auto flex flex-col items-center gap-3.5">
          <PrimaryButton type="submit">Send code</PrimaryButton>
          <p className="text-sm text-muted">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-brand hover:text-brand-dark">
              Log in
            </Link>
          </p>
        </div>
      </form>
    </main>
  );
}
