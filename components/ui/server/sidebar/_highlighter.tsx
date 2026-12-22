'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function SidebarHighlighter() {
  const pathname = usePathname();

  useEffect(() => {
    const links = document.querySelectorAll<HTMLAnchorElement>('a[href]');

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      const isActive = pathname === href || pathname.startsWith(href + '/');
      const indicator = link.querySelector('[data-active-indicator]');
      if (isActive) {
        link.setAttribute('aria-current', 'page');
        link.classList.add('bg-slate-100', 'font-semibold', 'text-slate-900');
        if (indicator instanceof HTMLElement) {
          indicator.removeAttribute('hidden');
        }
      } else {
        link.removeAttribute('aria-current');
        link.classList.remove('bg-slate-100', 'font-semibold', 'text-slate-900');
        if (indicator instanceof HTMLElement) {
          indicator.setAttribute('hidden', '');
        }
      }
    });
  }, [pathname]);

  return null;
}
