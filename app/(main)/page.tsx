'use client';

import Image from 'next/image';
import Viewer360 from './viewer-360/page';

export default function HomePage() {
  return (
    <div>
      <Image
        src="/logos/logo.png"
        alt="logo-detail"
        width={120}
        height={120}
        className="fixed z-50 top-4 right-4"
      />
      <Viewer360 />
    </div>
  );
}
