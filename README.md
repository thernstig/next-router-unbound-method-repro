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
npm run lint:properties
npm run typecheck
```

Both variants use the same hook and navigation calls as the original.
Only the local interface differs:

- [control.tsx](./control.tsx) declares `push` and `replace` as methods with `this: void`.
- [properties.tsx](./properties.tsx) declares them as function properties.

Both variants pass linting without type assertions or lint suppressions.
All three examples pass type checking.

The lockfile pins Next.js 16.6.0-canary.28, Oxlint 1.98.0, tsrs 7.1.0 and
TypeScript 6.0.3. Tested with Node.js 26.13.1 and npm 11.20.0.
