"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowRight, CalendarDays, CheckCircle2, Flag, Users } from "lucide-react";
import { PageHeader } from "@/components/admin-shell";
import {
  getAdminCheckins,
  getAdminStatsSummary,
  getDashboardSummary,
  watchAdminRecordEvents,
  type AdminCheckIn,
  type AdminStatsSummary,
  type DashboardSummaryResponse,
} from "@/services/adminApi";

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function shortDate(value: string | null) {
  if (!value) return "날짜 정보 없음";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value.slice(0, 10) : parsed.toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function statusLabel(status: string | null) {
  if (status === "VERIFIED") return "완료";
  if (status === "PENDING") return "검토 대기";
  if (status === "REJECTED") return "반려";
  return status ?? "상태 없음";
}

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummaryResponse | null>(null);
  const [stats, setStats] = useState<AdminStatsSummary | null>(null);
  const [checkins, setCheckins] = useState<AdminCheckIn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statsError, setStatsError] = useState(false);
  const [checkinsError, setCheckinsError] = useState(false);

  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const load = () => {
      controller?.abort();
      controller = new AbortController();
      const requestController = controller;
      Promise.allSettled([
        getDashboardSummary({ signal: requestController.signal }),
        getAdminStatsSummary(requestController.signal),
        getAdminCheckins("ALL", 0, 100, requestController.signal),
      ])
        .then(([dashboardResult, statsResult, checkinsResult]) => {
          if (!active || requestController.signal.aborted) return;
          if (dashboardResult.status === "fulfilled") {
            setSummary(dashboardResult.value);
            setError(null);
          } else {
            setSummary(null);
            setError("대시보드 데이터를 불러오지 못했습니다. 백엔드 연결과 로그인 상태를 확인하세요.");
          }
          if (statsResult.status === "fulfilled") {
            setStats(statsResult.value);
            setStatsError(false);
          } else {
            setStats(null);
            setStatsError(true);
          }
          if (checkinsResult.status === "fulfilled") {
            setCheckins(checkinsResult.value.content);
            setCheckinsError(false);
          } else {
            setCheckins([]);
            setCheckinsError(true);
          }
        })
        .finally(() => { if (active && !requestController.signal.aborted) setLoading(false); });
    };
    load();
    const activityController = new AbortController();
    void watchAdminRecordEvents("USER_ACTIVITY", load, activityController.signal);
    const interval = window.setInterval(load, 10000);
    return () => { active = false; controller?.abort(); activityController.abort(); window.clearInterval(interval); };
  }, []);

  const week = useMemo(() => {
    const today = new Date();
    const dates = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + index);
      return { key: dateKey(date), label: date.toLocaleDateString("ko-KR", { weekday: "short" }) };
    });
    const counts = new Map(dates.map(({ key }) => [key, 0]));
    for (const checkin of checkins) {
      const key = checkin.checkinDate?.slice(0, 10) ?? checkin.checkinTime?.slice(0, 10);
      if (key && counts.has(key)) counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return dates.map((date) => ({ ...date, count: counts.get(date.key) ?? 0 }));
  }, [checkins]);
  const maxWeekCount = Math.max(1, ...week.map(({ count }) => count));

  const kpis = [
    { label: "전체 회원", value: summary?.totalUsers, suffix: "명", hint: "누적 가입", icon: Users, tone: "blue" },
    { label: "오늘 체크인", value: summary?.todayCheckins, suffix: "건", hint: "오늘 기준", icon: CheckCircle2, tone: "emerald" },
    { label: "활성 크루", value: summary?.activeCrews, suffix: "개", hint: "모집·운영 중", icon: Flag, tone: "violet" },
    { label: "시스템 사용률", value: summary?.systemLoad, suffix: "%", hint: summary?.systemLoad == null ? "측정 불가" : summary.systemLoad > 80 ? "확인 필요" : "정상 범위", icon: Activity, tone: summary?.systemLoad != null && summary.systemLoad > 80 ? "rose" : "slate" },
  ] as const;

  const quickLinks = [
    { href: "/users", title: "회원 관리", detail: "회원 상태와 계정 확인", icon: Users },
    { href: "/checkins", title: "체크인 검수", detail: "최근 인증 활동 확인", icon: CheckCircle2 },
    { href: "/reports", title: "신고 처리", detail: "접수된 신고 검토", icon: Flag },
    { href: "/stats/checkins", title: "체크인 통계", detail: "누적·오늘 집계 보기", icon: CalendarDays },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="OVERVIEW & REAL-TIME METRICS" title="대시보드 Overview" description="회원, 체크인, 크루 운영 현황을 한눈에 확인합니다." />
      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">{error}</div>}

      <section aria-label="핵심 서비스 지표" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, suffix, hint, icon: Icon, tone }) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">{loading ? "—" : value ?? "—"}<span className="ml-1 text-base font-bold text-slate-500">{loading || value == null ? "" : suffix}</span></p></div>
              <span className={`rounded-xl p-2.5 ${tone === "blue" ? "bg-blue-50 text-blue-600" : tone === "emerald" ? "bg-emerald-50 text-emerald-600" : tone === "violet" ? "bg-violet-50 text-violet-600" : tone === "rose" ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-600"}`}><Icon size={19} /></span>
            </div>
            <p className="mt-3 text-xs text-slate-400">{hint}</p>
          </article>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="text-base font-bold text-slate-900">최근 7일 체크인</h2><p className="mt-1 text-xs text-slate-500">최근 체크인 목록에 기록된 실제 활동 수</p></div>
            <Link href="/checkins" className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700">전체 보기 <ArrowRight size={14} /></Link>
          </div>
          {checkinsError ? <p role="alert" className="mt-7 text-center text-sm text-rose-600">체크인 목록을 불러오지 못했습니다.</p> : <div className="mt-7 grid h-44 grid-cols-7 items-end gap-2 border-b border-slate-100 pb-2 sm:gap-4" aria-label="최근 7일 일별 체크인 수">
            {week.map(({ key, label, count }) => (
              <div key={key} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="text-[11px] font-semibold text-slate-500">{count}</span>
                <div className="flex h-32 w-full items-end rounded-t-lg bg-slate-50">
                  <div title={`${key}: ${count}건`} className="w-full rounded-t-lg bg-gradient-to-t from-rose-600 to-rose-400 transition-all" style={{ height: `${Math.max(count ? 12 : 3, (count / maxWeekCount) * 100)}%` }} />
                </div>
                <span className="text-[11px] font-medium text-slate-400">{label}</span>
              </div>
            ))}
          </div>}
          {checkins.length === 0 && !loading && !checkinsError && <p className="mt-3 text-center text-xs text-slate-400">아직 표시할 체크인 활동이 없습니다.</p>}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-base font-bold text-slate-900">운영 바로가기</h2>
          <p className="mt-1 text-xs text-slate-500">자주 확인하는 관리자 메뉴</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            {quickLinks.map(({ href, title, detail, icon: Icon }) => (
              <Link key={href} href={href} className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-rose-200 hover:bg-rose-50/50">
                <span className="rounded-lg bg-slate-100 p-2 text-slate-600 transition group-hover:bg-white group-hover:text-rose-600"><Icon size={17} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-slate-800">{title}</span><span className="mt-0.5 block text-xs text-slate-400">{detail}</span></span>
                <ArrowRight size={15} className="text-slate-300 group-hover:text-rose-500" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div><h2 className="text-base font-bold text-slate-900">최근 체크인 활동</h2><p className="mt-1 text-xs text-slate-500">백엔드에 저장된 최신 인증</p></div>
            <Link href="/checkins" className="text-xs font-bold text-slate-500 hover:text-rose-600">더 보기</Link>
          </div>
          {loading ? <p className="p-8 text-center text-sm text-slate-400">활동을 불러오는 중...</p> : checkins.length ? <div className="divide-y divide-slate-100">
            {checkins.slice(0, 5).map((item) => (
              <div key={item.checkInId} className="flex items-center gap-3 px-5 py-3.5">
                <span className="rounded-full bg-emerald-50 p-2 text-emerald-600"><CheckCircle2 size={16} /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{item.nickname || `회원 #${item.userId ?? "—"}`} · {item.actionTitle || "체크인"}</p><p className="mt-1 truncate text-xs text-slate-400">{item.goalTitle || "목표 미지정"}</p></div>
                <div className="shrink-0 text-right"><span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600">{statusLabel(item.status)}</span><p className="mt-1.5 text-[10px] text-slate-400">{shortDate(item.checkinTime ?? item.checkinDate)}</p></div>
              </div>
            ))}
          </div> : checkinsError ? <p role="alert" className="p-8 text-center text-sm text-rose-600">체크인 기록을 불러오지 못했습니다.</p> : <p className="p-8 text-center text-sm text-slate-400">최근 체크인 기록이 없습니다.</p>}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-base font-bold text-slate-900">운영 요약</h2><p className="mt-1 text-xs text-slate-500">서비스 DB의 현재 집계</p>
          <div className="mt-4 divide-y divide-slate-100">
            {[
              ["전체 목표", stats?.totalGoals], ["진행 중 목표", stats?.activeGoals],
              ["누적 신고 기록", stats?.totalReports], ["미처리 신고 기록", stats?.openReports],
            ].map(([label, value]) => <div key={String(label)} className="flex items-center justify-between py-3"><span className="text-sm text-slate-500">{label}</span><span className="text-sm font-bold text-slate-800">{loading ? "—" : typeof value === "number" ? value.toLocaleString() : "—"}</span></div>)}
          </div>
          {statsError && !loading && <p className="mt-2 text-xs text-rose-600">세부 집계를 불러오지 못했습니다.</p>}
        </section>
      </div>
    </div>
  );
}
