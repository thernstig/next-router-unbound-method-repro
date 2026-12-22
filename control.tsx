'use client';

import { useRouter } from 'next/navigation';

type Router = ReturnType<typeof useRouter>;

// Model the proposed type-only change without modifying Next.js.
interface BindingIndependentRouter {
  push(this: void, ...args: Parameters<Router['push']>): void;
  replace(this: void, ...args: Parameters<Router['replace']>): void;
}

export default function NavigationButton() {
  const router: BindingIndependentRouter = useRouter();
  const { push, replace } = router;
  return (
    <>
      <button onClick={() => push('/example')}>Push</button>
      <button onClick={() => replace('/example')}>Replace</button>
    </>
  );
}
