import type { Metadata } from "next";
import "./globals.css";
import { AdminShell } from "@/components/admin-shell";

export const metadata: Metadata = {
    title: "CheckInClub Admin Console",
    description: "CheckInClub 관리자 콘솔",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko">
        <body className="antialiased">
        {/* 모든 페이지에 LuckyStrike 다크 사이드바 적용 */}
        <AdminShell>{children}</AdminShell>
        </body>
        </html>
    );
}