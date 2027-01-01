"use client";
import {useActionState} from "react";
import Link from "next/link";
import { PrimaryButton } from "@/components/buttons";
import { PhoneField, TextField } from "@/components/fields";
import { sendCode } from "./action";

// The A2 form. "use client" means this part also runs in the browser,
// so it can update itself, e.g. to show an error message after you press Send code.
export function SignupForm() {
  const [state, formAction, pending] = useActionState(sendCode, null);
  return (
    // flex-1 lets the form fill the screen so the button sits at the bottom.
    <form action={formAction} className="flex flex-1 flex-col gap-5">
      <div className="flex flex-col gap-3.5">
        <TextField label="Your full name" name="fullName" autoComplete="name" defaultValue = {state?.fullName} />
        <TextField
          label="Business name (what buyers know you as)"
          name="businessName"
          autoComplete="organization"
          defaultValue = {state?.businessName}
        />
        <PhoneField name="phone" placeholder="803 555 4417" defaultValue = {state?.phoneTyped} />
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
                {state?.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
                <PrimaryButton type="submit" disabled={pending}>Send code</PrimaryButton>
        <p className="text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand hover:text-brand-dark">
            Log in
          </Link>
        </p>
      </div>
    </form>
  );
}
