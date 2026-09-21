"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Bot, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import type { ReactNode } from "react";

const navigation = [
  { href: "/", label: "메인 대시보드", icon: LayoutDashboard },
  { href: "/users", label: "유저 & 목표 관리", icon: Users },
  { href: "/checkins", label: "체크인 피드", icon: ShieldCheck },
  { href: "/ai", label: "AI 상태 확인", icon: Bot },
  { href: "/system", label: "시스템 & 스케줄러", icon: Activity },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
      <main className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto flex min-h-screen max-w-[1600px]">
          {/* 데스크톱 사이드바 */}
          <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-4 py-6 lg:block">
            <div className="mb-10 flex items-center gap-3 px-2">
              <div className="grid size-9 place-items-center rounded-xl bg-blue-600 text-sm font-black text-white">C</div>
              <div>
                <p className="font-bold tracking-tight">CheckInClub</p>
                <p className="text-xs text-slate-500">Admin Console</p>
              </div>
            </div>

            <nav className="space-y-1" aria-label="관리자 메뉴">
              {navigation.map(({ href, label, icon: Icon }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                    <Link
                        key={href}
                        href={href}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                            active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"
                        }`}
                    >
                      <Icon size={18} />
                      {label}
                    </Link>
                );
              })}
            </nav>

            {/* 노란색 '연동 준비 중' 배너 제거 및 하단 안내문만 깔끔하게 유지 */}
            <p className="mt-14 px-1 text-xs leading-5 text-slate-400">
              관리자 조치는 감사 로그에 자동 기록됩니다.
            </p>
          </aside>

          {/* 메인 콘텐츠 영역 */}
          <div className="flex min-w-0 flex-1 flex-col">
            {/* 모바일 상단 헤더 (모바일 '샘플 화면' 태그 제거) */}
            <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 lg:hidden">
              <div className="flex items-center gap-2 font-bold">
                <span className="grid size-7 place-items-center rounded-lg bg-blue-600 text-xs text-white">C</span>
                CheckInClub
              </div>
            </header>

            {/* 모바일 네비게이션 바 */}
            <nav className="flex overflow-x-auto border-b border-slate-200 bg-white px-3 lg:hidden" aria-label="모바일 관리자 메뉴">
              {navigation.map(({ href, label }) => (
                  <Link
                      key={href}
                      href={href}
                      className={`shrink-0 border-b-2 px-3 py-3 text-xs font-medium ${
                          pathname === href ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500"
                      }`}
                  >
                    {label}
                  </Link>
              ))}
            </nav>

            {children}
          </div>
        </div>
      </main>
  );
}

export function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return (
      <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-blue-600">{eyebrow}</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>
        {action}
      </header>
  );
}