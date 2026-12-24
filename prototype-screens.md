# Manuel prototype: screens and flows

This file describes the clickable prototype designed in claude.ai, so Claude Code can follow it.
It is a design reference, not code. All names, numbers and businesses are example data.
Prototype link (owner only): https://claude.ai/artifact/BNvS3ZFTGDJuWvYJ1EGuEm

## Look and feel

- Mobile first: designed at 390 x 844 (phone). Must also work on desktop.
- Background: #F6F7F4 (off-white). Cards: white #FFFFFF, border #DCE3DE, radius 16px.
- Primary green: #0B6E4F (buttons, ticks). Dark text: #10231B. Muted text: #4B5B53.
- Light green tint: #E3F1EA (protection boxes, "Seller view" chip).
- Amber: #F2A93B accent; light amber #FDF0DC with text #7A4A06 ("Buyer view" chip, warnings).
- Dispute red: #9A2B1E (dispute buttons), light #FBEAE7.
- Fonts: "Space Grotesk" (700) for headings and the wordmark, "Inter" for everything else.
- Inputs: 48px tall, radius 12px, border #CBD6CF, white. Labels 13px semibold above inputs.
- Main button: 54px tall, radius 14px, green, white text, pinned to the bottom of the screen.
- Secondary button: 52px, white with border #CBD6CF.
- Touch targets at least 44px. Icons are simple line icons, no emoji.
- Every screen has a header row: back arrow (left), "Manuel" wordmark (centre), role chip (right).
- Money is shown as ₦ with thousands separators, e.g. ₦420,000.

## Page 1: Seller starts a deal

1. **New protected deal** (seller)
   - Fields: What are you selling? / Price / Delivery (e.g. "Rider, Lagos") / Deliver within (e.g. "3 days").
   - Photos of the actual item (used if there's a dispute): thumbnails + "add photo" button.
   - Summary card: Buyer pays ₦420,000 · Manuel fee (1.5%) −₦6,300 · You receive ₦413,700.
   - Note: "Ship only when Manuel says the payment is secured. No more fake transfer alerts."
   - Button: Create payment link → screen 2.

2. **Payment link ready** (seller)
   - Tick icon, deal card (item, price), link box "[YOUR DOMAIN]/d/7Q4K2" with Copy.
   - Button: Send on WhatsApp → screen 3.
   - "What happens next" numbered steps: buyer pays and money is held; you deliver; buyer checks
     the item and gives the rider a 4-digit code; the code releases the money to you.

3. **Pay safely for this item** (buyer opens the link)
   - Seller card: initials avatar, business name + verified badge, record
     ("Verified seller · 37 completed deals · 0 lost disputes").
   - Item, price, delivery area, delivery window.
   - Green box "Your money is held, not sent": licensed bank partner holds it until you confirm;
     you get a 4-digit code, give it to the rider only after checking; something wrong → open a dispute.
   - Pay with: Bank transfer / Card (toggle).
   - Button: Continue to pay ₦420,000 → screen 4.

4. **Confirm your phone** (buyer)
   - "Your payment, delivery code and dispute button are tied to this number. No sign-up form."
   - Phone field with fixed "+234" prefix, 6 single-digit code boxes.
   - "Not arriving? Get it on WhatsApp or call me."
   - Note: "This also creates your Manuel account, so you can track this purchase any time."
   - Button: Confirm and pay ₦420,000 → screen 5.

5. **Payment secured. Ship now.** (seller)
   - Big green banner: "₦420,000 is confirmed held by our bank partner. Not a screenshot, not an SMS alert."
   - Deal card: item, price, "Buyer verified by phone · area · deliver within".
   - "Send your buyer an update": fixed options only — Packed / Handed to rider / Delayed by 1 day /
     Share rider details. One selected at a time.
   - Text: fixed updates give both sides a clear record; buyer gets each one on WhatsApp.
   - Button: Send update → screen 6.

6. **Payment held safely** (buyer)
   - Timeline: You paid (time) ✓ · Held by bank partner ✓ · Out for delivery (current, amber) ·
     Released to seller (after your code).
   - Dark card "Your delivery code": large digits e.g. 4821, plus "Check the item first.
     Giving this code to the rider releases your payment to the seller."
   - Buttons: Rider has arrived → screen 7; "Something's wrong? Open a dispute" → Dispute.

7. **Confirm delivery** (seller / rider)
   - "Let the buyer check the item. Then ask for their 4-digit code and enter it here."
   - Deal summary, 4 code boxes.
   - Warning: "Three wrong codes pause the deal, and our team calls both sides."
   - Button: Confirm and release payment → screen 8.

8. **Payment released**
   - Big tick, "₦413,700 is on its way to [seller]'s bank account. It usually arrives within [PAYOUT TIME]."
   - Buyer rating: 5 stars.
   - Note: the deal now counts toward the seller's verified record.
   - Link card: "Buyer: see all your protected purchases" → B4.
   - Button: Start another deal → screen 1.

**Dispute** (buyer, from screen 6)
   - "Your ₦420,000 stays held while we sort this out. Don't give the rider your code."
   - Reason (pick one): Not as described / Item damaged / Wrong item / Not delivered.
   - "Tell us what happened" text area; "Add photos, video or chat screenshots" upload.
   - "We contact both you and the seller and reply within [RESPONSE TIME]."
   - Button (red): Submit dispute.

## Page 2: Buyer starts a deal

- **B1 Request a protected deal** (buyer): seller's WhatsApp number or Instagram handle, what you're
  buying, price agreed, deliver to, within. Note: no money moves until the seller accepts.
  Button: Create request link → B2.
- **B2 Send this to the seller** (buyer): ready-written WhatsApp-style message explaining Manuel
  (money held by a bank until received, seller paid on confirmation, no fake alerts) + link
  "[YOUR DOMAIN]/r/K82PQ". Buttons: Send on WhatsApp → B3; Copy message for Instagram.
- **B3 A buyer wants to pay you safely** (seller): buyer card (name, "Verified by phone ·
  3 protected purchases · 0 false disputes"), item, price, delivery, fee and "You receive".
  "New to Manuel? Accepting takes about 2 minutes to set up your seller account" → A2.
  Buttons: Accept deal → screen 3; Suggest a change.
- **B4 My purchases** (buyer): masked phone, dark "Your buyer record" card, list of purchases with
  status pills (Out for delivery / Waiting for seller / Completed). Button: Request a protected deal → B1.

## Page 3: Sign up and log in (Phase 1 builds these first)

- **A1 Welcome**: wordmark, shield icon, heading "Buy and sell online without the trust problem",
  line "A licensed bank partner holds the money until the buyer receives their order."
  Three benefit rows (Buyers / Sellers / record). Buttons: "I'm selling: create account" → A2;
  "I'm buying: request a protected deal" → B1; text link "Have an account? Log in" → Log in.
- **A2 Create your seller account**: full name, business name (what buyers know you as),
  phone with +234 prefix, checkbox agreeing to Terms, Dispute policy, Privacy notice.
  Button: Send code → A3. Link: Already have an account? Log in.
- **A3 Enter the 6-digit code**: "We sent it by SMS to +234 803 *** 4417. Wrong number?",
  6 code boxes, "Resend SMS in 0:45" countdown, "Code not arriving?" with Via WhatsApp / Call me.
  Button: Verify → A4 (version one: skip A4 and go to A7).
- **A4 Create a 6-digit passcode**: dots + number pad. LATER, not in version one.
- **A5 Verify your identity (NIN)** and **A6 Payout bank account**: LATER, when the bank partner is signed.
  A5 can be skipped ("you can't receive payouts yet").
- **A7 You're ready to sell**: tick, checklist (phone confirmed / identity / payout), button
  "Create your first deal" → screen 1.
- **Log in**: phone with +234, (passcode LATER), "Forgot passcode?", note about new phones.
  Version one: phone + code only. Button: Log in → screen 1.

## Rules shown in the design

- Only sellers fill in a sign-up form. Buyers get an account by confirming their phone when they pay
  or request a deal.
- Buyers and sellers keep talking on WhatsApp; Manuel shows deal status, fixed updates and evidence.
- No phone numbers are shown on public pages.
