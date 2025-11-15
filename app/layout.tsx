import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
    title: 'dzs academic',
    description: '丁斋生博士个人学术网站 - 专注于人工智能、计算机视觉、多模态融合、知识蒸馏研究',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="zh-CN" data-oid="vhpxa8m">
            <body className="" data-oid="wc.t:go">
                {children}
            </body>
        </html>
    );
}
