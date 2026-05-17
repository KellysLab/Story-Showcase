'use client';

import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

/* ========== Types ========== */

interface JournalEntry {
  id: string;
  type: string;
  title_zh: string;
  title_en: string;
  cover_image: string | null;
  published_at: string;
}

interface JournalDetail {
  id: string;
  type: string;
  title_zh: string;
  title_en: string;
  content_zh: Record<string, unknown>;
  content_en: Record<string, unknown>;
  cover_image: string | null;
  media: Record<string, unknown> | null;
  published_at: string;
}

const typeColors: Record<string, string> = {
  essay: 'bg-primary/15 text-primary',
  sketch: 'bg-warm-yellow/20 text-warm-yellow',
  process: 'bg-rust-light/15 text-rust-light',
  collage: 'bg-concrete/20 text-concrete',
};

/* ========== Journal List ========== */

function JournalList() {
  const { locale, t } = useLocale();
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [activeType, setActiveType] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const typeParam = activeType !== 'all' ? `?type=${activeType}` : '';
    fetch(`/api/journals${typeParam}`)
      .then((res) => res.json())
      .then((res) => {
        setJournals(res.data ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [activeType]);

  const types = ['all', 'essay', 'sketch', 'process', 'collage'];
  const typeLabels: Record<string, string> = {
    all: t('journal.all'),
    essay: t('journal.essay'),
    sketch: t('journal.sketch'),
    process: t('journal.process'),
    collage: t('journal.collage'),
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-calligraphy text-3xl sm:text-4xl font-bold text-primary ink-splatter inline-block pb-4">
          {t('journal.title')}
        </h1>

        <div className="mt-8 flex flex-wrap gap-2">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-3 py-1.5 text-sm border transition-all duration-200
                ${activeType === type
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-primary'
                }`}
            >
              {typeLabels[type]}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-20 text-muted-foreground">
              {t('common.loading')}
            </div>
          ) : journals.length === 0 ? (
            <div className="col-span-full text-center py-20 text-muted-foreground italic">
              {locale === 'zh' ? '还没有手记，故事正在酝酿中...' : 'No journals yet, stories are brewing...'}
            </div>
          ) : (
            journals.map((journal, i) => (
              <Link
                key={journal.id}
                href={`/journal?id=${journal.id}`}
                className="paper-card p-5 sm:p-6 group hover:shadow-lg transition-all duration-300 animate-fade-slide-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span
                  className={`inline-block px-2 py-0.5 text-xs font-medium ${typeColors[journal.type] ?? 'bg-muted text-muted-foreground'}`}
                >
                  {typeLabels[journal.type] ?? journal.type}
                </span>
                <h2 className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary transition-colors pencil-line inline-block">
                  {locale === 'zh' ? journal.title_zh : journal.title_en}
                </h2>
                <p className="mt-3 text-xs text-muted-foreground font-mono">
                  {new Date(journal.published_at).toLocaleDateString(
                    locale === 'zh' ? 'zh-CN' : 'en-US',
                    { year: 'numeric', month: 'long', day: 'numeric' }
                  )}
                </p>
                <div className="mt-4 text-xs text-primary/60 group-hover:text-primary transition-colors">
                  {t('journal.readMore')} →
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ========== Journal Detail ========== */

function JournalDetail() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [journal, setJournal] = useState<JournalDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/journals?slug=${id}`)
      .then((res) => res.json())
      .then((res) => {
        setJournal(res.data ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center text-muted-foreground">
        {t('common.loading')}
      </div>
    );
  }

  if (!journal) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center text-muted-foreground italic">
        {locale === 'zh' ? '找不到这篇手记' : 'Journal entry not found'}
      </div>
    );
  }

  const content = locale === 'zh' ? journal.content_zh : journal.content_en;
  const body = (content?.body as string) ?? '';
  const steps = content?.steps as string[] | undefined;
  const tags = content?.tags as string[] | undefined;

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          ← {t('journal.backToList')}
        </Link>

        <span className="inline-block px-2 py-0.5 text-xs font-medium bg-primary/15 text-primary mb-4">
          {journal.type === 'essay' ? t('journal.essay') :
           journal.type === 'sketch' ? t('journal.sketch') :
           journal.type === 'process' ? t('journal.process') :
           t('journal.collage')}
        </span>

        <h1 className="text-calligraphy text-2xl sm:text-3xl lg:text-4xl font-bold text-primary ink-splatter inline-block pb-2">
          {locale === 'zh' ? journal.title_zh : journal.title_en}
        </h1>

        <p className="mt-4 text-sm text-muted-foreground font-mono">
          {new Date(journal.published_at).toLocaleDateString(
            locale === 'zh' ? 'zh-CN' : 'en-US',
            { year: 'numeric', month: 'long', day: 'numeric' }
          )}
        </p>

        <article className="mt-10">
          {journal.type === 'essay' && (
            <div>
              {body.split('\n').map((paragraph, i) => (
                <p key={i} className="text-foreground/80 leading-relaxed font-serif text-base sm:text-lg mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {journal.type === 'sketch' && (
            <div className="text-center py-8">
              {body && (
                <p className="text-handwrite text-xl sm:text-2xl text-foreground/80 italic">
                  {body}
                </p>
              )}
            </div>
          )}

          {journal.type === 'process' && (
            <div>
              {body.split('\n').map((paragraph, i) => (
                <p key={i} className="text-foreground/80 leading-relaxed font-serif text-base sm:text-lg mb-4">
                  {paragraph}
                </p>
              ))}
              {steps && steps.length > 0 && (
                <div className="mt-8 space-y-4">
                  {steps.map((step, i) => (
                    <div key={i} className="paper-card p-4 flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary/10 text-primary text-sm font-bold rounded-sm">
                        {i + 1}
                      </span>
                      <span className="text-foreground/80 font-serif">{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {journal.type === 'collage' && (
            <div>
              <p className="text-foreground/80 leading-relaxed font-serif text-base sm:text-lg mb-6">
                {body}
              </p>
              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs border border-border text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </article>

        {/* Interaction section */}
        <div className="mt-16 pt-8 border-t border-border/50">
          <InteractionSection targetId={journal.id} targetType="journal" />
        </div>
      </div>
    </div>
  );
}

/* ========== Interaction Component ========== */

function InteractionSection({ targetId, targetType }: { targetId: string; targetType: string }) {
  const { locale, t } = useLocale();
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Array<{ id: string; content: string; author_name: string | null; created_at: string }>>([]);
  const [commentText, setCommentText] = useState('');
  const [commentName, setCommentName] = useState('');

  useEffect(() => {
    fetch(`/api/interactions?target_id=${targetId}&target_type=${targetType}`)
      .then((res) => res.json())
      .then((res) => {
        const data = res.data ?? [];
        setLikes(data.filter((d: { type: string }) => d.type === 'like').length);
        setComments(data.filter((d: { type: string }) => d.type === 'comment'));
      })
      .catch(() => {});
  }, [targetId, targetType]);

  const handleLike = async () => {
    if (liked) return;
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_id: targetId, target_type: targetType, type: 'like' }),
      });
      const data = await res.json();
      if (data.data) {
        setLikes((prev) => prev + 1);
        setLiked(true);
      }
    } catch { /* ignore */ }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_id: targetId,
          target_type: targetType,
          type: 'comment',
          content: commentText,
          author_name: commentName || null,
        }),
      });
      const data = await res.json();
      if (data.data) {
        setComments((prev) => [...prev, data.data[0]]);
        setCommentText('');
        setCommentName('');
      }
    } catch { /* ignore */ }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-2 border transition-all duration-200
            ${liked
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border text-muted-foreground hover:border-primary/40 hover:text-primary'
            }`}
        >
          <span className={liked ? 'text-primary' : ''}>♥</span>
          <span className="text-sm">{t('interact.like')}</span>
          <span className="text-xs font-mono">{likes}</span>
        </button>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4 pencil-line inline-block">
          {t('interact.comment')}
        </h3>

        {comments.length > 0 && (
          <div className="space-y-3 mb-6">
            {comments.map((comment) => (
              <div key={comment.id} className="paper-card p-3 sm:p-4">
                <p className="text-sm text-foreground/80">{comment.content}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  {comment.author_name && <span>{comment.author_name}</span>}
                  <span className="font-mono">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-3">
          <input
            type="text"
            value={commentName}
            onChange={(e) => setCommentName(e.target.value)}
            placeholder={t('interact.yourName')}
            className="w-full max-w-xs px-3 py-2 text-sm bg-transparent border border-border 
              focus:border-primary focus:outline-none placeholder:text-muted-foreground/50"
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={t('interact.leaveComment')}
              className="flex-1 px-3 py-2 text-sm bg-transparent border border-border 
                focus:border-primary focus:outline-none placeholder:text-muted-foreground/50"
              onKeyDown={(e) => e.key === 'Enter' && handleComment()}
            />
            <button
              onClick={handleComment}
              disabled={!commentText.trim()}
              className="px-4 py-2 text-sm border border-primary text-primary
                hover:bg-primary hover:text-primary-foreground transition-all
                disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {t('interact.submitComment')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========== Main Page (Router) ========== */

function JournalPageContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  if (id) {
    return <JournalDetail />;
  }
  return <JournalList />;
}

export default function JournalPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center text-muted-foreground">
        Loading...
      </div>
    }>
      <JournalPageContent />
    </Suspense>
  );
}
