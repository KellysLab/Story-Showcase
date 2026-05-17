'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { type Locale, localeNames } from '@/lib/i18n';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', labelKey: 'nav.home' as const },
  { href: '/journal', labelKey: 'nav.journal' as const },
  { href: '/interact', labelKey: 'nav.interact' as const },
  { href: '/contact', labelKey: 'nav.contact' as const },
];

export function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-calligraphy text-lg sm:text-xl font-semibold text-primary tracking-wide">
              {locale === 'zh' ? '未完成的故事' : 'Unfinished Stories'}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || 
                (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 text-sm transition-colors relative
                    ${isActive
                      ? 'text-primary font-semibold rough-underline'
                      : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  {t(link.labelKey)}
                </Link>
              );
            })}
            
            {/* Locale switcher */}
            <button
              onClick={toggleLocale}
              className="ml-3 px-2.5 py-1 text-sm border border-border rounded-sm 
                text-muted-foreground hover:text-primary hover:border-primary/50 
                transition-colors font-mono"
            >
              {localeNames[locale === 'zh' ? 'en' : locale === 'en' ? 'zh' : 'zh']}
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleLocale}
              className="px-2 py-1 text-xs border border-border rounded-sm text-muted-foreground"
            >
              {locale === 'zh' ? 'EN' : '中'}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-1.5 text-muted-foreground hover:text-foreground"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="sm:hidden pb-4 pt-2 border-t border-border/30">
            {navLinks.map((link) => {
              const isActive = pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-2 py-2 text-sm transition-colors
                    ${isActive
                      ? 'text-primary font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                  {t(link.labelKey)}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
