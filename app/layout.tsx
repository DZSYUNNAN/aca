import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'dzs academic',
    description: '丁斋生博士个人学术网站 - 专注于人工智能、计算机视觉、多模态融合、知识蒸馏研究',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="zh-CN" data-oid="ntf67d6">
            <body className={inter.className} data-oid="i2yfnqm">
                {children}
            </body>
        </html>
    );
}
