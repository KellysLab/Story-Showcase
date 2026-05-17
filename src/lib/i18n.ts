export type Locale = 'zh' | 'en';

export const defaultLocale: Locale = 'zh';

export const locales: Locale[] = ['zh', 'en'];

export const localeNames: Record<Locale, string> = {
  zh: '中文',
  en: 'EN',
};

type TranslationKeys = {
  // Navigation
  'nav.home': string;
  'nav.journal': string;
  'nav.interact': string;
  'nav.contact': string;
  // Home
  'home.subtitle': string;
  'home.cta': string;
  // Journal
  'journal.title': string;
  'journal.essay': string;
  'journal.sketch': string;
  'journal.process': string;
  'journal.collage': string;
  'journal.all': string;
  'journal.readMore': string;
  'journal.backToList': string;
  // Interact
  'interact.title': string;
  'interact.like': string;
  'interact.comment': string;
  'interact.submission': string;
  'interact.storyline': string;
  'interact.leaveComment': string;
  'interact.submitComment': string;
  'interact.yourName': string;
  'interact.submitArtwork': string;
  'interact.continueStory': string;
  // Contact
  'contact.title': string;
  'contact.name': string;
  'contact.email': string;
  'contact.message': string;
  'contact.send': string;
  'contact.sent': string;
  // Common
  'common.loading': string;
  'common.error': string;
};

const zh: TranslationKeys = {
  'nav.home': '自述',
  'nav.journal': '手记',
  'nav.interact': '互动',
  'nav.contact': '联系',
  'home.subtitle': '艺术是未完成的呼吸，是未说出的回响',
  'home.cta': '走进创作',
  'journal.title': '创作手记',
  'journal.essay': '随笔',
  'journal.sketch': '速写',
  'journal.process': '过程',
  'journal.collage': '拼贴',
  'journal.all': '全部',
  'journal.readMore': '继续阅读',
  'journal.backToList': '返回手记',
  'interact.title': '访客互动',
  'interact.like': '共鸣',
  'interact.comment': '留言',
  'interact.submission': '投稿',
  'interact.storyline': '故事线',
  'interact.leaveComment': '写下你的想法...',
  'interact.submitComment': '发送',
  'interact.yourName': '你的名字（选填）',
  'interact.submitArtwork': '上传你的创作回应',
  'interact.continueStory': '续写这段故事...',
  'contact.title': '联系 / 合作',
  'contact.name': '姓名',
  'contact.email': '邮箱',
  'contact.message': '留言',
  'contact.send': '发送',
  'contact.sent': '已发送',
  'common.loading': '加载中...',
  'common.error': '出了点问题',
};

const en: TranslationKeys = {
  'nav.home': 'Statement',
  'nav.journal': 'Journal',
  'nav.interact': 'Interact',
  'nav.contact': 'Contact',
  'home.subtitle': 'Art is the breath of the unfinished, the echo of the unspoken',
  'home.cta': 'Enter the Process',
  'journal.title': 'Creative Journal',
  'journal.essay': 'Essay',
  'journal.sketch': 'Sketch',
  'journal.process': 'Process',
  'journal.collage': 'Collage',
  'journal.all': 'All',
  'journal.readMore': 'Read more',
  'journal.backToList': 'Back to journal',
  'interact.title': 'Visitor Interaction',
  'interact.like': 'Resonate',
  'interact.comment': 'Comment',
  'interact.submission': 'Submit',
  'interact.storyline': 'Storyline',
  'interact.leaveComment': 'Share your thoughts...',
  'interact.submitComment': 'Send',
  'interact.yourName': 'Your name (optional)',
  'interact.submitArtwork': 'Upload your creative response',
  'interact.continueStory': 'Continue this story...',
  'contact.title': 'Contact / Collaborate',
  'contact.name': 'Name',
  'contact.email': 'Email',
  'contact.message': 'Message',
  'contact.send': 'Send',
  'contact.sent': 'Sent',
  'common.loading': 'Loading...',
  'common.error': 'Something went wrong',
};

export const translations: Record<Locale, TranslationKeys> = { zh, en };

export type TranslationKey = keyof TranslationKeys;
