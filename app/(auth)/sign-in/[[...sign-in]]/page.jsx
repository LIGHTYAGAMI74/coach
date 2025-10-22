// app/(auth)/sign-in/[[...sign-in]]/page.jsx or page.tsx

import { SignIn } from '@clerk/nextjs';
import React from 'react';

const Page = () => {
  return <SignIn  />;
};

export default Page;
