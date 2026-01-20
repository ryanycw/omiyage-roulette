import type { Metadata } from 'next';
import { Noto_Sans_TC, Noto_Serif_TC, Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google';
import Providers from '@/components/Providers';
import './globals.css';

const notoSansTC = Noto_Sans_TC({
  variable: '--font-noto-sans-tc',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const notoSerifTC = Noto_Serif_TC({
  variable: '--font-noto-serif-tc',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const notoSansJP = Noto_Sans_JP({
  variable: '--font-noto-sans-jp',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const notoSerifJP = Noto_Serif_JP({
  variable: '--font-noto-serif-jp',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: '伴手禮抽獎 | 日本土產輪盤',
  description: '日本旅遊伴手禮抽獎活動，轉動輪盤贏取精美日本土產！',
  keywords: ['抽獎', '輪盤', '伴手禮', '日本土產', '抽獎活動'],
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body
        className={`${notoSansTC.variable} ${notoSerifTC.variable} ${notoSansJP.variable} ${notoSerifJP.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
