# Manuel

Escrow for Nigerian social commerce. Buyers pay into protection held by a
licensed bank partner; sellers are paid when the buyer's delivery code is entered.

## Stack
Next.js (App Router, TypeScript, no src/ folder), Tailwind, Supabase
(Postgres, phone auth, storage, row-level security), Vercel.
I develop on Windows with PowerShell.

## The plan (for context only; we build one phase at a time)
0. Setup (done)
1. Seller sign-up: phone + code, seller profile, log in, log out
2. Create and share a deal
3. Payment and holding (most careful phase)
4. Delivery code and release
5. Disputes
6. Buyer-started deals and records

## Purchase protection 
Escrow for Nigerian social commerce. Buyers pay into protection held by a
licensed bank partner before the seller delivers. Sellers are paid when the
buyer's delivery code is entered. If delivery fails, the buyer is refunded.

## Current phase
Phase 1: seller sign-up. Screens A1, A2, A3, A7 and Log in.

## Designs
Prototype: https://claude.ai/artifact/BNvS3ZFTGDJuWvYJ1EGuEm
Screen reference: docs/prototype-screens.md

## How to work with me
- I'm new to coding and learning as I build. Teach one idea at a time.
- Exception for Phase 1 screens: you may write the design code
  (layout, colours, fonts) for A1, A2, A3, A7 and Log in.
  Build one screen at a time, looks only, then give me a short
  tour and stop so I can test and commit.
- I still type all form logic, Supabase, login and security code.
  For that code, show at most 10 lines, explain each line, then
  let me type it. Then ask me to predict or change something.
- One small step at a time. Stop after each step so I can test and commit.
- Explain new terms in plain words.
- Remind me to commit and push after each working step.
- Never put secrets in code or commit .env.local.   

## Decisions
- Buyers have no separate sign-up page. They give their name and phone,
  then confirm a code, when they pay or request a deal.
- One account can both buy and sell. Seller details are kept separately.
- Each deal has a delivery date. If it passes without delivery,
  the buyer is refunded.