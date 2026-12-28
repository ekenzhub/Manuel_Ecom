import type { Metadata } from "next";
import { PrimaryLink } from "@/components/buttons";
import { CheckIcon, DoneIcon } from "@/components/icons";
import { ScreenHeader } from "@/components/screen-header";

export const metadata: Metadata = {
  title: "You're ready to sell · Manuel",
};

// A7 You're ready to sell. Shown after the code is verified.
// Phase 1 only confirms the phone, so the checklist has one item.
// "Identity verified" and "Payout account added" come back in later phases.
export default function ReadyPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-6 px-5 pt-4 pb-6">
      <ScreenHeader />

      {/* Big tick, heading and message, all centred */}
      <div className="flex flex-col items-center gap-3 pt-6 text-center">
        <div className="flex size-[76px] items-center justify-center rounded-full bg-brand text-white">
          <CheckIcon className="size-[38px]" />
        </div>
        <h1 className="font-heading text-[30px] leading-[1.15] font-bold">
          You&apos;re ready to sell
        </h1>
        <p className="max-w-[310px] text-[15px] leading-normal text-muted">
          Your seller account is set up. Create your first protected deal and
          send the link to a buyer.
        </p>
      </div>

      {/* Checklist card */}
      <ul className="rounded-2xl border border-card-line bg-white px-4 py-1.5">
        <li className="flex h-[52px] items-center gap-3 text-[15px]">
          <DoneIcon className="size-[22px] flex-none" />
          <span>Phone number confirmed</span>
        </li>
      </ul>

      {/* Creating deals is Phase 2, so this button goes nowhere yet */}
      <div className="mt-auto">
        <PrimaryLink href="#">Create your first deal</PrimaryLink>
      </div>
    </main>
  );
}
