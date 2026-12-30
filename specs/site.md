# Requirements and acceptance criteria: realestate-real-estate-analyzer-web

What this site must do, and how to see that it does. Taken on 2026-12-31 from `PRODUCT.md` and from the behaviour that the
code and tests already hold; it adds no new promise. A named test checks the main part of its criterion, not every word of it. What the site is, for whom and what it must not claim: `PRODUCT.md`.

## Acceptance criteria

### AC-01 First view

- **Given / when:** A visitor opens `/`.
- **Then:** The page shows four sample listings with their gross yield, plus any the visitor saved, with North Pier Residence selected at 30% down. It marks sample figures as sample data and says it is not broker or investment advice.
- **Checked by:**
  - `tests/home.test.tsx`: "opens on North Pier Residence at 30% down"
  - `tests/home.test.tsx`: "lists all four listings with their gross yield"
  - `tests/home.test.tsx`: "reads saved listings back on load"

### AC-02 Figures for a listing

- **Given / when:** The visitor selects a listing.
- **Then:** Price, rent, area, gross yield (yearly rent ÷ price), initial cash, yearly rent and payback before loans (initial cash ÷ yearly rent) follow that listing. Loans and costs are not counted.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "the numbers for each sample listing match a hand calculation"
  - `tests/home.test.tsx`: "selects another listing and recomputes every figure"
  - `tests/realestate.test.ts`: "derives initial cash and gross payback from the down payment"

### AC-03 Down payment

- **Given / when:** The visitor moves the slider or types a percentage.
- **Then:** It takes whole percentages from 10 to 80, and cash and payback follow. A typed value outside the range or with a fraction is clamped or rounded when committed, and the page says why.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "the down payment slider and the number box move cash and payback together"
  - `tests/home.test.tsx`: "takes a typed down payment and keeps the slider in step"
  - `tests/home.test.tsx`: "commits a typed down payment on Enter, rounded like on blur, and every figure follows"

### AC-04 Add and remove your own listing

- **Given / when:** The visitor adds a listing with name, asking price, monthly rent and floor area.
- **Then:** It is selected, marked as the visitor's own figures, and still there after a reload when the browser can save it and every figure is a normal number. The visitor can remove it.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "add your own listing by keyboard: figures are exact, saved, then removed"
  - `tests/home.test.tsx`: "shows an empty state, then checks and adds a listing of your own"
  - `tests/home.test.tsx`: "cancels the form and removes an added listing"

### AC-05 Wrong input

- **Given / when:** The visitor submits the form with an empty or wrong field.
- **Then:** Nothing is added and each wrong field says what is wrong: name empty or over 60 characters, price under ฿100,000, rent not above ฿0, a year of rent above the price, area not above 0 or over 10,000 m², or a number in a wrong format.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "wrong or empty input is explained and nothing is added"
  - `tests/realestate.test.ts`: "names each problem"
  - `tests/realestate.test.ts`: "checks the number format before dropping thousands separators"

### AC-06 Damaged or full storage

- **Given / when:** The saved listings are damaged, or the browser refuses to save.
- **Then:** Saved entries without a text id and name and positive figures are ignored (one that reuses a sample's id is not caught), and the sample listings still work. A listing that cannot be saved stays until the visitor leaves the page or another tab saves, and the page says it would not save.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "damaged saved data is ignored; a full browser store is reported"
  - `tests/home.test.tsx`: "keeps an added listing for the visit and says so when the browser will not save"
  - `tests/realestate.test.ts`: "parses saved listings and drops anything malformed"

### AC-07 Two tabs

- **Given / when:** The visitor has the app open in two tabs.
- **Then:** A listing saved in one tab shows in the other, and, while saving works, a later add in a stale tab keeps what the other tab saved. Two saves at the very same moment can still lose one.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "a second tab sees what the first saved"
  - `tests/own-listings.test.ts`: "adds on top of what another tab saved, never over it"
  - `tests/own-listings.test.ts`: "follows another tab's change through the storage event"

### AC-08 Keyboard and screen reader

- **Given / when:** A visitor uses the keyboard or a screen reader.
- **Then:** A listing can be added with the keyboard, and focus returns to the add button. A change of listing made in this tab is announced; a move of the down payment does not use that announcement.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "add your own listing by keyboard: figures are exact, saved, then removed"
  - `tests/home.test.tsx`: "announces a listing change but not a down-payment move"
  - `tests/home.test.tsx`: "shows an empty state, then checks and adds a listing of your own"

### AC-09 Unknown address and framing

- **Given / when:** A visitor opens an address that does not exist, or another site tries to frame the app.
- **Then:** The address answers 404 with a page that has a heading. The headers allow framing only by the app itself and bookchaowalit.com sites, and turn off content type guessing.
- **Checked by:**
  - `e2e/analyzer.e2e.ts`: "security headers, and a real 404 page"

### AC-10 Error reports

- **Given / when:** The browser or the server throws an error.
- **Then:** With `NEXT_PUBLIC_SENTRY_DSN` unset, Sentry is off. When it is set: User, request data, breadcrumbs and extra context are removed from each error, and query strings of addresses in its text are cut. Free text is not searched for personal data. The SDK's own session and delivery reports do not pass this filter.
- **Checked by:**
  - `tests/sentry.test.ts`: "Sentry stays disabled when no DSN is configured"
  - `tests/sentry.test.ts`: "scrubEvent drops request data, user, breadcrumbs and extra context"
  - `tests/sentry.test.ts`: "drops the request path that captureRequestError adds and strips query strings"
  - `tests/sentry.test.ts`: "strips query strings from URLs in the exception message, frames and debug images"

## Done when

1. `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass, and so does CI on the pull request.
2. Every criterion above still holds. A change of behaviour changes its criterion and its test in the same pull request.
3. After the merge the live address in `PRODUCT.md` answers 200 and shows the change.
