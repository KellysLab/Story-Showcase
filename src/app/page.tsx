'use client';

import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface ArtistStatement {
  title: string;
  subtitle: string;
  body: string;
  signature: string;
}

export default function HomePage() {
  const { locale, t } = useLocale();
  const [statement, setStatement] = useState<ArtistStatement | null>(null);

  useEffect(() => {
    fetch('/api/config?key=artist_statement')
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          const raw = locale === 'zh' ? res.data.value_zh : res.data.value_en;
          if (raw) setStatement(raw as unknown as ArtistStatement);
        }
      })
      .catch(() => {});
  }, [locale]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 py-20 sm:py-32 lg:py-40 text-center">
        {/* Decorative ink splatters */}
        <div className="absolute top-16 left-[10%] w-3 h-3 rounded-full bg-primary/10 rotate-45" />
        <div className="absolute top-28 right-[15%] w-2 h-2 rounded-full bg-primary/15" />
        <div className="absolute bottom-24 left-[20%] w-4 h-4 rounded-full bg-rust/8 rotate-12" />

        {/* Title */}
        <h1 className="text-calligraphy text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-wider animate-fade-slide-up">
          {statement?.title ?? (locale === 'zh' ? '未完成的故事' : 'Unfinished Stories')}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground italic font-serif animate-fade-slide-up delay-200">
          {statement?.subtitle ?? t('home.subtitle')}
        </p>

        {/* Decorative pencil line */}
        <div className="mt-8 w-48 h-px bg-gradient-to-r from-transparent via-border to-transparent animate-fade-slide-up delay-300" />

        {/* Body */}
        <div className="mt-10 max-w-2xl mx-auto animate-fade-slide-up delay-300">
          <p className="text-base sm:text-lg leading-relaxed text-foreground/80 font-serif">
            {statement?.body}
          </p>
          {statement?.signature && (
            <p className="mt-4 text-sm text-muted-foreground text-handwrite text-lg">
              {statement.signature}
            </p>
          )}
        </div>

        {/* CTA */}
        <Link
          href="/journal"
          className="mt-12 inline-flex items-center gap-2 px-6 py-3 
            border border-primary text-primary text-sm font-medium
            hover:bg-primary hover:text-primary-foreground
            transition-all duration-300 animate-fade-slide-up delay-500"
        >
          {t('home.cta')}
          <span className="text-xs">→</span>
        </Link>
      </section>

      {/* Featured Section - preview cards */}
      <section className="px-4 pb-20 sm:pb-32">
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              href: '/journal',
              titleZh: '创作手记',
              titleEn: 'Creative Journal',
              descZh: '随笔、速写、过程、拼贴——创作的每一种呼吸',
              descEn: 'Essays, sketches, processes, collages—every breath of creation',
            },
            {
              href: '/interact',
              titleZh: '访客互动',
              titleEn: 'Visitor Interaction',
              descZh: '共鸣、留言、投稿、续写——让叙事不止于此',
              descEn: 'Resonate, comment, submit, continue—let the narrative go beyond',
            },
            {
              href: '/contact',
              titleZh: '联系合作',
              titleEn: 'Contact & Collaborate',
              descZh: '如果你也被什么触动了，来聊聊',
              descEn: 'If something touched you too, let\'s talk',
            },
          ].map((card, i) => (
            <Link
              key={card.href}
              href={card.href}
              className="paper-card p-6 group hover:shadow-lg transition-all duration-300
                animate-fade-slide-up"
              style={{ animationDelay: `${(i + 1) * 150}ms` }}
            >
              <h3 className="text-calligraphy text-lg font-semibold text-primary group-hover:text-rust-light transition-colors">
                {locale === 'zh' ? card.titleZh : card.titleEn}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {locale === 'zh' ? card.descZh : card.descEn}
              </p>
              <div className="mt-4 text-xs text-primary/60 group-hover:text-primary transition-colors">
                →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
