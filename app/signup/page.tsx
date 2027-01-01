import type { Metadata } from "next";
import { ScreenHeader } from "@/components/screen-header";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Create your seller account · Manuel",
};

// A2 Create your seller account.
// The page itself stays on the server; the form lives in signup-form.tsx.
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

      <SignupForm />
    </main>
  );
}
