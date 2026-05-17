'use client';

import { useLocale } from '@/hooks/use-locale';
import { useState } from 'react';

export default function ContactPage() {
  const { locale, t } = useLocale();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
        return;
      }
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError(t('common.error'));
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        {/* Page Title */}
        <h1 className="text-calligraphy text-3xl sm:text-4xl font-bold text-primary ink-splatter inline-block pb-4">
          {t('contact.title')}
        </h1>

        <p className="mt-6 text-muted-foreground font-serif leading-relaxed">
          {locale === 'zh'
            ? '如果你被什么触动了，想聊聊创作，或者有任何合作想法——我在这里。'
            : 'If something touched you, if you want to talk about creation, or if you have any collaboration ideas—I\'m here.'}
        </p>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {t('contact.name')} <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-transparent border border-border 
                focus:border-primary focus:outline-none placeholder:text-muted-foreground/40
                paper-card"
              placeholder={locale === 'zh' ? '你的名字' : 'Your name'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {t('contact.email')} <span className="text-primary">*</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-transparent border border-border 
                focus:border-primary focus:outline-none placeholder:text-muted-foreground/40
                paper-card"
              placeholder={locale === 'zh' ? '你的邮箱' : 'Your email'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {t('contact.message')} <span className="text-primary">*</span>
            </label>
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-transparent border border-border 
                focus:border-primary focus:outline-none placeholder:text-muted-foreground/40
                paper-card resize-none"
              placeholder={
                locale === 'zh'
                  ? '写下你想说的...'
                  : 'Write what you want to say...'
              }
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          {sent && (
            <p className="text-sm text-primary font-medium">
              ✓ {t('contact.sent')}
            </p>
          )}

          <button
            type="submit"
            disabled={sent}
            className="px-8 py-3 text-sm border border-primary text-primary font-medium
              hover:bg-primary hover:text-primary-foreground transition-all duration-300
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('contact.send')}
          </button>
        </form>

        {/* Additional Info */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="paper-card p-5">
              <h3 className="text-sm font-semibold text-primary mb-2 pencil-line inline-block">
                {locale === 'zh' ? '媒体资料' : 'Media Kit'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {locale === 'zh'
                  ? '如需艺术家简历、作品高清图、展览历史等媒体资料，请通过上方表单联系。'
                  : 'For artist CV, high-res images, exhibition history and other media materials, please reach out via the form above.'}
              </p>
            </div>
            <div className="paper-card p-5">
              <h3 className="text-sm font-semibold text-primary mb-2 pencil-line inline-block">
                {locale === 'zh' ? '合作邀请' : 'Collaboration'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {locale === 'zh'
                  ? '开放各类合作：展览、委托创作、驻留项目、跨界合作。期待与你的对话。'
                  : 'Open to all forms of collaboration: exhibitions, commissions, residencies, cross-disciplinary projects. Looking forward to the conversation.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
