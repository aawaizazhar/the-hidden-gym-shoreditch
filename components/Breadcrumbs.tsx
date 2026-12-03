import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { buildBreadcrumbJsonLd, type BreadcrumbEntry } from '@/lib/seo';

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length <= 1) return null;

  const jsonLd = buildBreadcrumbJsonLd(items);

  return (
    <div className="border-b border-[rgba(22,21,15,0.14)] bg-[#F3F1EA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-3"
      >
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#6E6A5E]">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="w-3 h-3 text-[#6E6A5E]/70 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span aria-current="page" className="text-[#16150F]">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="hover:text-[#E44E12] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
