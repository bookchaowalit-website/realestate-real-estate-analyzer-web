# Real Estate Analyzer — Product truth

> Inferred from the code and copy (no user interview). Checked against the portfolio card claims review
> (`portfolio-site-web/docs/audits/CARD-CLAIMS-REVIEW-2026-10.md`, row `real-estate-analyzer`, evidence Prototype:
> "copy is accurate") on 2026-10-23.

## What it is

A client-only calculator over four hard-coded sample listings (condo, townhouse, studio, shop-house), plus listings the visitor adds.

## Who it is for

A portfolio visitor, or a small investor sketching Bangkok-style rental numbers, who wants gross yield and payback
side by side.

## What works today

1. The index lists four sample records with their gross yield; selecting one shows price, rent, area, a field note
   and a yield bar.
2. The down-payment slider (10-80% in 1% steps, or typed) updates initial cash and payback before loans, next to the annual gross rent (initial cash ÷ annual gross rent; loan repayments are not counted, so payback with a loan is longer).
3. You can add your own listing (name, asking price, monthly rent, floor area) and remove it. It is kept in this
   browser's localStorage when the browser allows it.
4. Front-end and server errors go to Sentry (no tracing; user and request fields are removed, free text is not searched) when `NEXT_PUBLIC_SENTRY_DSN` is set.

## What does not work (and must not be claimed)

- There is no listing API, broker, mortgage or net-yield model, and no investment recommendation.
- No account or sync. No API route. No product analytics.

## Known limits

- A long unbroken listing name (up to 60 characters) can overflow the selected-listing header and callout at 320px;
  only the list rows wrap it.
- On a bad submit, focus moves to the first wrong field before React renders the new error, so a screen reader may
  read the field without its error, and nothing is announced when focus is already on that field.
- The down-payment percentage is shown in an `<output>`, whose implicit status role may announce the value again
  while the slider itself announces it.

## Live URL and deploy state

- Live: https://real-estate.bookchaowalit.com (HTTP 200 on 2026-10-23).
- The Vercel project `bookchaowalit-real-estate-analyzer-frontend` is linked to this repository (`bookchaowalit-website/realestate-real-estate-analyzer-web`, branch `main`), so every
  push to `main` deploys to production. Last production deploy: the Next 16.4.2 security patch (e38d17f), by Git on
  2026-10-23.
- The L2 commits (lib/tests/Sentry/CI/docs) pushed on 2026-10-23 did not deploy: Vercel answered "Deployment rate
  limited — retry in 24 hours" (free-plan limit of 100 deployments per day). The live site shows the patch build
  until the next deploy of `main` after the quota resets.
- `NEXT_PUBLIC_SENTRY_DSN` is set on the Vercel project (Sentry project `realestate-real-estate-analyzer-web`, org `personal-yu0`); it takes effect
  with that next deploy.

## Boundaries

- Browser-only. All listings and figures are synthetic demonstration data.
- Two tabs saving own listings at the same moment can still lose one save (last write wins).
- If a save fails and another tab updates storage, the unsaved in-memory change is replaced by the other tab's data.
- If the browser refuses to save (storage full), a removed own listing disappears from the page but may come back on reload; there is no separate notice for this.
