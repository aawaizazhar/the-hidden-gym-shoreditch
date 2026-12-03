import type { ReactNode } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import type { BreadcrumbEntry } from '@/lib/seo';

interface SubpageShellProps {
  breadcrumbs: BreadcrumbEntry[];
  children: ReactNode;
}

export default function SubpageShell({
  breadcrumbs,
  children,
}: SubpageShellProps) {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="overflow-x-clip focus:outline-none"
      >
        <Breadcrumbs items={breadcrumbs} />
        {children}
        <Footer />
      </main>
    </>
  );
}
