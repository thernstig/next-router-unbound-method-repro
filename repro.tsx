'use client';

import { useRouter } from 'next/navigation';

export default function NavigationButton() {
  const { push, replace } = useRouter();
  return (
    <>
      <button onClick={() => push('/example')}>Push</button>
      <button onClick={() => replace('/example')}>Replace</button>
    </>
  );
}
