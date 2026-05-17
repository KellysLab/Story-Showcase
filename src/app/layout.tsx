import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import { LocaleProvider } from '@/hooks/use-locale';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '未完成的故事 | Unfinished Stories',
    template: '%s | 未完成的故事',
  },
  description:
    '一个关于混合媒介创作的个人艺术展览——讲述作品背后的故事，建立与观众的真实连接。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh">
      <body className="antialiased min-h-screen noise-overlay">
        {isDev && <Inspector />}
        <LocaleProvider>
          <SiteHeader />
          <main>{children}</main>
        </LocaleProvider>
      </body>
    </html>
  );
}
