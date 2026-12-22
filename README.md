# Next.js App Router: unbound-method

Destructuring `push` and `replace` from `useRouter()` triggers two
`typescript/unbound-method` errors. This is a lint reproduction, so there's
no need to start a Next.js server.

## Reproduce

```sh
npm ci
npm run lint:repro
```

Oxlint reports both methods on line 6 of [repro.tsx](./repro.tsx) and exits
with code 1.

## Compare

```sh
npm run lint:control
npm run typecheck
```

Both commands exit with code 0. [control.tsx](./control.tsx) uses the same
hook and navigation calls, but declares `this: void` on the two methods via
a local interface. There's no type assertion or lint suppression.

The lockfile pins Next.js 16.6.0-canary.28, Oxlint 1.98.0, tsrs 7.1.0 and
TypeScript 6.0.3. Tested with Node.js 26.13.1 and npm 11.20.0.
