import type { Metadata } from "next";
import Link from "next/link";
import { PrimaryButton } from "@/components/buttons";
import { CodeBoxes } from "@/components/code-boxes";
import { ChatIcon, PhoneIcon } from "@/components/icons";
import { ScreenHeader } from "@/components/screen-header";

export const metadata: Metadata = {
  title: "Enter the code · Manuel",
};

// Example only. When you add the logic, this becomes the seller's real
// number, with the middle digits hidden.
const maskedPhone = "+234 803 *** 4417";

// The two small grey buttons in the "Code not arriving?" card.
const helpButton =
  "flex h-[46px] items-center justify-center gap-2 rounded-xl border border-line bg-background text-sm font-semibold hover:border-brand";

// A3 Enter the 6-digit code. Looks only: nothing is sent or checked yet.
export default function VerifyPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-[22px] px-5 pt-4 pb-6">
      <ScreenHeader backHref="/signup" />

      {/* Heading */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-heading text-[28px] leading-[1.15] font-bold">
          Enter the 6-digit code
        </h1>
        <p className="text-[15px] leading-[1.45] text-muted">
          We sent it by SMS to {maskedPhone}.{" "}
          <Link href="/signup" className="font-semibold text-brand hover:text-brand-dark">
            Wrong number?
          </Link>
        </p>
      </div>

      <form className="flex flex-1 flex-col gap-[22px]">
        <CodeBoxes length={6} label="Verification code" />

        {/* Countdown: the number will tick down when you add the logic */}
        <p className="text-sm text-muted">
          Resend SMS in <span className="font-semibold text-foreground">0:45</span>
        </p>

        {/* Other ways to get the code */}
        <div className="flex flex-col gap-3 rounded-2xl border border-card-line bg-white p-4">
          <span className="text-sm font-semibold">Code not arriving?</span>
          <div className="grid grid-cols-2 gap-2.5">
            <button type="button" className={helpButton}>
              <ChatIcon className="size-[17px]" />
              Via WhatsApp
            </button>
            <button type="button" className={helpButton}>
              <PhoneIcon className="size-[17px]" />
              Call me
            </button>
          </div>
        </div>

        <div className="mt-auto">
          <PrimaryButton>Verify</PrimaryButton>
        </div>
      </form>
    </main>
  );
}
