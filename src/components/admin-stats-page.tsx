"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import { getAdminStatsSummary, watchAdminRecordEvents, type AdminStatsSummary } from "@/services/adminApi";

const labels: Record<string, { eyebrow: string; title: string; description: string; values: (keyof AdminStatsSummary)[] }> = {
  users: { eyebrow: "USER STATISTICS", title: "회원 통계", description: "회원·목표·크루의 DB 집계입니다.", values: ["totalUsers", "totalGoals", "activeGoals", "activeCrews"] },
  checkins: { eyebrow: "CHECK-IN STATISTICS", title: "체크인 통계", description: "체크인 테이블에서 집계한 실제 건수입니다.", values: ["totalCheckins", "todayCheckins"] },
  reports: { eyebrow: "REPORT STATISTICS", title: "신고·푸시 통계", description: "저장된 신고와 푸시 발송 건수입니다.", values: ["totalReports", "openReports", "totalPushRequests"] },
};
const valueLabels: Record<keyof AdminStatsSummary, string> = {
  totalUsers: "전체 회원", totalCheckins: "누적 체크인", todayCheckins: "오늘 체크인", activeCrews: "진행 중 크루", totalGoals: "전체 목표", activeGoals: "진행 중 목표", totalReports: "누적 신고 기록", openReports: "미처리 신고 기록", totalPushRequests: "푸시 발송",
};

export function AdminStatsPage({ kind }: { kind: keyof typeof labels }) {
  const config = labels[kind];
  const [data, setData] = useState<AdminStatsSummary | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadToken, setReloadToken] = useState(0);
  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const load = () => {
      controller?.abort();
      controller = new AbortController();
      const requestController = controller;
      getAdminStatsSummary(requestController.signal).then((summary) => { if (active) { setData(summary); setError(""); } }).catch((cause) => {
        if (active && !requestController.signal.aborted) setError(cause instanceof Error ? cause.message : "통계를 불러오지 못했습니다.");
      }).finally(() => { if (active) setLoading(false); });
    };
    load();
    const activityController = new AbortController();
    void watchAdminRecordEvents("USER_ACTIVITY", load, activityController.signal);
    const interval = window.setInterval(load, 10000);
    return () => { active = false; controller?.abort(); activityController.abort(); window.clearInterval(interval); };
  }, [reloadToken]);

  return <div>
    <PageHeader eyebrow={config.eyebrow} title={config.title} description={config.description} />
    {error && <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700"><span>{error}</span><button type="button" onClick={() => { setLoading(true); setError(""); setReloadToken((value) => value + 1); }} className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-rose-100">다시 불러오기</button></div>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{config.values.map((key) => { const value = data?.[key]; return <article key={key} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-semibold text-slate-500">{valueLabels[key]}</p><p className="mt-3 text-2xl font-bold text-slate-900">{loading || value == null ? "—" : value.toLocaleString()}</p></article>; })}</div>
    {kind === "reports" && <p className="mt-4 text-xs text-slate-400">신고 건수는 관리자 신고 기록으로 저장된 항목 기준입니다.</p>}
  </div>;
}
