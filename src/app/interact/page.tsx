'use client';

import { useLocale } from '@/hooks/use-locale';
import { useEffect, useState } from 'react';

interface Storyline {
  id: string;
  title_zh: string;
  title_en: string;
  seed_content_zh: string;
  seed_content_en: string;
  created_at: string;
}

interface Continuation {
  id: string;
  content: string;
  author_name: string | null;
  created_at: string;
}

export default function InteractPage() {
  const { locale, t } = useLocale();
  const [activeTab, setActiveTab] = useState<'like' | 'comment' | 'submission' | 'storyline'>('like');
  const [storylines, setStorylines] = useState<Storyline[]>([]);
  const [selectedStoryline, setSelectedStoryline] = useState<Storyline | null>(null);
  const [continuations, setContinuations] = useState<Continuation[]>([]);
  const [continueText, setContinueText] = useState('');
  const [continueName, setContinueName] = useState('');
  const [likesCount, setLikesCount] = useState(0);
  const [recentComments, setRecentComments] = useState<Array<{ id: string; content: string; author_name: string | null; target_type: string; created_at: string }>>([]);
  const [submissions, setSubmissions] = useState<Array<{ id: string; content: string; author_name: string | null; media_url: string | null; created_at: string }>>([]);

  useEffect(() => {
    // Fetch storylines
    fetch('/api/storylines')
      .then((res) => res.json())
      .then((res) => setStorylines(res.data ?? []))
      .catch(() => {});

    // Fetch likes count
    fetch('/api/interactions?type=like')
      .then((res) => res.json())
      .then((res) => setLikesCount((res.data ?? []).length))
      .catch(() => {});

    // Fetch recent comments
    fetch('/api/interactions?type=comment')
      .then((res) => res.json())
      .then((res) => setRecentComments(res.data ?? []))
      .catch(() => {});

    // Fetch submissions
    fetch('/api/interactions?type=submission')
      .then((res) => res.json())
      .then((res) => setSubmissions(res.data ?? []))
      .catch(() => {});
  }, []);

  const handleSelectStoryline = (storyline: Storyline) => {
    setSelectedStoryline(storyline);
    fetch(`/api/interactions?target_id=${storyline.id}&target_type=storyline&type=continuation`)
      .then((res) => res.json())
      .then((res) => setContinuations(res.data ?? []))
      .catch(() => {});
  };

  const handleContinue = async () => {
    if (!continueText.trim() || !selectedStoryline) return;
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_id: selectedStoryline.id,
          target_type: 'storyline',
          type: 'continuation',
          content: continueText,
          author_name: continueName || null,
        }),
      });
      const data = await res.json();
      if (data.data) {
        setContinuations((prev) => [...prev, data.data[0]]);
        setContinueText('');
        setContinueName('');
      }
    } catch {}
  };

  const tabs = [
    { key: 'like' as const, label: t('interact.like') },
    { key: 'comment' as const, label: t('interact.comment') },
    { key: 'submission' as const, label: t('interact.submission') },
    { key: 'storyline' as const, label: t('interact.storyline') },
  ];

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Page Title */}
        <h1 className="text-calligraphy text-3xl sm:text-4xl font-bold text-primary ink-splatter inline-block pb-4">
          {t('interact.title')}
        </h1>

        {/* Tab Navigation */}
        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-sm border transition-all duration-200
                ${activeTab === tab.key
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-primary'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-10">
          {/* Like / Resonate */}
          {activeTab === 'like' && (
            <div className="text-center py-16">
              <div className="inline-flex flex-col items-center gap-4">
                <span className="text-6xl text-primary/30">♥</span>
                <span className="text-4xl font-bold text-primary font-mono">{likesCount}</span>
                <p className="text-muted-foreground text-sm">
                  {locale === 'zh'
                    ? '每一次共鸣，都是无声的对话'
                    : 'Every resonance is a silent conversation'}
                </p>
              </div>
            </div>
          )}

          {/* Comments */}
          {activeTab === 'comment' && (
            <div>
              {recentComments.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground italic">
                  {locale === 'zh' ? '还没有留言，期待你的声音' : 'No comments yet, your voice is awaited'}
                </div>
              ) : (
                <div className="space-y-4">
                  {recentComments.map((comment) => (
                    <div key={comment.id} className="paper-card p-4 sm:p-5">
                      <p className="text-foreground/80 font-serif">{comment.content}</p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        {comment.author_name && <span>{comment.author_name}</span>}
                        <span className="font-mono">
                          {new Date(comment.created_at).toLocaleDateString(
                            locale === 'zh' ? 'zh-CN' : 'en-US'
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Submissions */}
          {activeTab === 'submission' && (
            <div>
              <p className="text-muted-foreground text-sm mb-8 italic">
                {locale === 'zh'
                  ? '观众投稿的创作回应，让叙事不止于此'
                  : 'Creative responses from visitors, taking the narrative further'}
              </p>
              {submissions.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground italic">
                  {locale === 'zh' ? '还没有投稿，等待你的创作' : 'No submissions yet, your creation is awaited'}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {submissions.map((sub) => (
                    <div key={sub.id} className="paper-card p-4">
                      {sub.media_url && (
                        <div className="w-full h-40 bg-muted/30 mb-3 flex items-center justify-center text-muted-foreground text-xs">
                          {locale === 'zh' ? '作品图片' : 'Artwork'}
                        </div>
                      )}
                      {sub.content && (
                        <p className="text-sm text-foreground/80">{sub.content}</p>
                      )}
                      {sub.author_name && (
                        <p className="mt-2 text-xs text-muted-foreground">— {sub.author_name}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Storylines */}
          {activeTab === 'storyline' && (
            <div>
              {!selectedStoryline ? (
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm mb-6 italic">
                    {locale === 'zh'
                      ? '选择一条故事线，续写属于你的篇章'
                      : 'Choose a storyline and continue the narrative'}
                  </p>
                  {storylines.length === 0 ? (
                    <div className="text-center py-16 text-muted-foreground italic">
                      {locale === 'zh' ? '故事线正在酝酿中...' : 'Storylines are brewing...'}
                    </div>
                  ) : (
                    storylines.map((sl) => (
                      <button
                        key={sl.id}
                        onClick={() => handleSelectStoryline(sl)}
                        className="w-full text-left paper-card p-5 sm:p-6 group hover:shadow-lg transition-all"
                      >
                        <h3 className="text-lg font-semibold text-primary group-hover:text-rust-light transition-colors pencil-line inline-block">
                          {locale === 'zh' ? sl.title_zh : sl.title_en}
                        </h3>
                        <p className="mt-3 text-sm text-foreground/80 leading-relaxed font-serif line-clamp-3">
                          {locale === 'zh' ? sl.seed_content_zh : sl.seed_content_en}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              ) : (
                <div>
                  {/* Back button */}
                  <button
                    onClick={() => {
                      setSelectedStoryline(null);
                      setContinuations([]);
                    }}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
                  >
                    ← {locale === 'zh' ? '返回故事线列表' : 'Back to storylines'}
                  </button>

                  {/* Storyline content */}
                  <h2 className="text-calligraphy text-2xl font-bold text-primary">
                    {locale === 'zh' ? selectedStoryline.title_zh : selectedStoryline.title_en}
                  </h2>
                  <div className="mt-6 paper-card p-5 sm:p-6">
                    <p className="text-foreground/80 leading-relaxed font-serif text-base sm:text-lg italic">
                      {locale === 'zh' ? selectedStoryline.seed_content_zh : selectedStoryline.seed_content_en}
                    </p>
                    <p className="mt-2 text-xs text-primary/60 text-handwrite">
                      — {locale === 'zh' ? '种子内容' : 'Seed content'}
                    </p>
                  </div>

                  {/* Continuations */}
                  {continuations.length > 0 && (
                    <div className="mt-6 space-y-4">
                      {continuations.map((cont) => (
                        <div key={cont.id} className="paper-card p-4 ml-4 sm:ml-8">
                          <p className="text-foreground/80 font-serif leading-relaxed">{cont.content}</p>
                          <div className="mt-2 text-xs text-muted-foreground">
                            {cont.author_name && <span>{cont.author_name}</span>}
                            <span className="font-mono ml-2">
                              {new Date(cont.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Continue form */}
                  <div className="mt-6 space-y-3 ml-4 sm:ml-8">
                    <input
                      type="text"
                      value={continueName}
                      onChange={(e) => setContinueName(e.target.value)}
                      placeholder={t('interact.yourName')}
                      className="w-full max-w-xs px-3 py-2 text-sm bg-transparent border border-border 
                        focus:border-primary focus:outline-none placeholder:text-muted-foreground/50"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={continueText}
                        onChange={(e) => setContinueText(e.target.value)}
                        placeholder={t('interact.continueStory')}
                        className="flex-1 px-3 py-2 text-sm bg-transparent border border-border 
                          focus:border-primary focus:outline-none placeholder:text-muted-foreground/50"
                        onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
                      />
                      <button
                        onClick={handleContinue}
                        disabled={!continueText.trim()}
                        className="px-4 py-2 text-sm border border-primary text-primary
                          hover:bg-primary hover:text-primary-foreground transition-all
                          disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        {t('interact.submitComment')}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
