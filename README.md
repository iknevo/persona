# Persona

An 8-bit personality test. Take 52 questions, meet one of 16 characters, and watch how your
results change over time.

Next.js, Hono, Tailwind, shadcn, Better Auth, MongoDB, T3 Env.

## Run it

1. Fill in every value in `.env` (each one is explained there; `.env.example` is the template).
2. `pnpm install`
3. `pnpm dev`, then open http://localhost:3000

The app checks `.env` when it starts and names anything missing.

`pnpm test` runs the unit tests, `pnpm typecheck` and `pnpm lint` check the code.

## Where things are

- `src/i18n/dictionaries/`: all text, including the questions, in English (`en`), Standard Arabic
  (`ar`) and Egyptian Arabic (`arz`). `pnpm test` fails if a translation is missing.
- `src/lib/test/questions.ts`: which side each answer counts toward. Keep an odd number per pair (that is what rules out
  ties) and raise `TEST_VERSION` when you change them.
- `src/lib/test/scoring.ts`: scoring
- `src/lib/test/characters.ts`: the pixel art for the 16 characters
- `src/lib/site.ts`: the app's name
- `src/server/`: database, sign-in, saved attempts, and the Hono API mounted at `/api`
- `src/env.ts`: environment variable checks

## Accounts and data

- Signing up with an email address requires opening a link sent to it (`src/server/email.ts`, through
  Gmail). Google and GitHub accounts skip this.
- A deleted account can be restored for 30 days (`RESTORE_DAYS` in `src/lib/account.ts`).
  `src/server/cleanup.ts` then erases it. It runs after a page visit, at most once an hour per server
  instance.
- `eraseAccount` in `src/server/account.ts` removes everything a user has. If you store something
  new per user, erase it there too.
- The privacy policy is in the dictionaries under `privacy`. When what is stored or who receives it
  changes, update it, and the date in `src/app/[lang]/privacy/page.tsx`.

## Languages

English has no prefix (`/test`), Standard Arabic is under `/ar` and Egyptian Arabic under `/arz`.
`src/proxy.ts` handles this and remembers the visitor's choice in a cookie. To add a language, add
it to `src/i18n/config.ts`, `src/i18n/format.ts` and `src/i18n/dictionaries/`.

## Deploying

Set the same variables on the host, with `BETTER_AUTH_URL` as the public address, and add that
address's callback URLs to the Google and GitHub apps.
