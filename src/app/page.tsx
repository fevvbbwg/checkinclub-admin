"use client";

import { useCallback, useEffect, useState } from "react";
import { Bot, CheckCircle2, RefreshCw, Users, type LucideIcon } from "lucide-react";
import { AdminShell, PageHeader } from "@/components/admin-shell";

// 차트 데이터 (샘플 레이아웃 유지)
const trend = [[54, 31], [62, 38], [58, 42], [79, 46], [68, 51], [84, 57], [72, 49], [91, 62], [75, 55], [88, 68], [96, 61], [82, 59], [103, 74], [97, 69]];

// 백엔드 AdminDashboardResponse DTO 연동 인터페이스
interface DashboardSummary {
  totalUsers: number;
  todayCheckins: number;
  activeCrews: number;
  systemLoad: number;
}

export default function DashboardPage() {
  const [updatedAt, setUpdatedAt] = useState("방금 전");
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 백엔드 대시보드 API 호출 함수 (useCallback으로 메모이제이션)
  const fetchDashboardData = useCallback(() => {
    fetch("/api/admin/dashboard/summary")
        .then((res) => {
          if (!res.ok) throw new Error("대시보드 데이터를 불러오는 데 실패했습니다.");
          return res.json();
        })
        .then((data: DashboardSummary) => {
          setSummary(data);
          setLoading(false);
          setUpdatedAt(new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }));
        })
        .catch((err) => {
          console.error("Dashboard Fetch 에러:", err);
          setLoading(false);
        });
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // 버튼 클릭 시 수동 새로고침 처리
  const handleRefresh = () => {
    setLoading(true);
    fetchDashboardData();
  };

  return (
      <AdminShell>
        <section className="p-5 sm:p-8">
          <PageHeader
              eyebrow="운영 현황 · 실시간 데이터"
              title="메인 대시보드"
              description="Spring Boot 백엔드와 실시간 연동된 대시보드 지표입니다."
              action={
                <button
                    onClick={handleRefresh}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:bg-slate-50"
                >
                  <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> 새로고침{" "}
                  <span className="text-slate-400">{updatedAt}</span>
                </button>
              }
          />

          {/* 상단 주요 지표 카드 영역 (백엔드 실시간 연동 수치 반영) */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric
                icon={Users}
                title="총 가입 회원"
                value={loading ? "..." : `${summary?.totalUsers.toLocaleString() || 0}명`}
                detail="DB에 등록된 전체 유저 수"
                tone="blue"
            />
            <Metric
                icon={CheckCircle2}
                title="오늘 체크인"
                value={loading ? "..." : `${summary?.todayCheckins.toLocaleString() || 0}건`}
                detail="오늘 하루 완료된 체크인"
                tone="emerald"
            />
            <Metric
                icon={Bot}
                title="활성 크루"
                value={loading ? "..." : `${summary?.activeCrews.toLocaleString() || 0}개`}
                detail="현재 활동 중인 모임"
                tone="violet"
            />
            <Metric
                icon={Users}
                title="시스템 부하"
                value={loading ? "..." : `${summary?.systemLoad || 0}%`}
                detail="서버 평균 CPU / 메모리"
                tone="blue"
            />
          </div>

          {/* 일자별 추이 및 카테고리별 비중 차트 */}
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.65fr_1fr]">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-semibold">일자별 체크인 추이</h2>
                  <p className="mt-1 text-sm text-slate-500">최근 14일 · 과제 제출 건수</p>
                </div>
                <div className="flex gap-3 text-xs text-slate-500">
                <span>
                  <i className="mr-1 inline-block size-2 rounded-full bg-blue-500" />
                  수행형
                </span>
                  <span>
                  <i className="mr-1 inline-block size-2 rounded-full bg-amber-400" />
                  측정형
                </span>
                </div>
              </div>
              <div className="flex h-60 items-end gap-1.5 border-b border-slate-100 pb-1 sm:gap-2">
                {trend.map(([execution, measurement], index) => (
                    <div
                        className="flex h-full flex-1 items-end justify-center gap-0.5"
                        key={index}
                        title={`${14 - index}일 전: 수행 ${execution}, 측정 ${measurement}`}
                    >
                      <div className="w-full max-w-3 rounded-t-sm bg-blue-500" style={{ height: `${execution / 1.15}%` }} />
                      <div className="w-full max-w-3 rounded-t-sm bg-amber-400" style={{ height: `${measurement / 1.15}%` }} />
                    </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-slate-400">
                <span>14일 전</span>
                <span>7일 전</span>
                <span>오늘</span>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-semibold">목표 카테고리별 비중</h2>
              <p className="mt-1 text-sm text-slate-500">진행 중인 목표 2,734개</p>
              <div
                  className="mx-auto my-7 grid size-44 place-items-center rounded-full"
                  style={{
                    background:
                        "conic-gradient(#2563eb 0 35%, #8b5cf6 35% 59%, #10b981 59% 78%, #f59e0b 78% 91%, #cbd5e1 91% 100%)",
                  }}
              >
                <div className="grid size-28 place-items-center rounded-full bg-white text-center">
                  <strong className="text-xl">2,734</strong>
                  <span className="text-xs text-slate-500">전체 목표</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  ["운동", "35%", "bg-blue-600"],
                  ["공부", "24%", "bg-violet-500"],
                  ["개발", "19%", "bg-emerald-500"],
                  ["자격증", "13%", "bg-amber-500"],
                  ["기타", "9%", "bg-slate-300"],
                ].map(([name, rate, color]) => (
                    <div className="flex items-center justify-between" key={name}>
                  <span>
                    <i className={`mr-2 inline-block size-2 rounded-full ${color}`} />
                    {name}
                  </span>
                      <b>{rate}</b>
                    </div>
                ))}
              </div>
            </section>
          </div>

          {/* AI 상태 및 자동화 스케줄러 현황 */}
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold">AI 상태 요약</h2>
              <p className="mt-1 text-sm text-slate-500">최근 24시간 기준</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Status title="재설계 수락률" value="68.2%" sub="수락 58 · 거절 27" />
                <Status title="LLM 성공률" value="99.1%" sub="Groq 99.6% · Ollama 98.2%" />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold">자동화 스케줄러</h2>
              <p className="mt-1 text-sm text-slate-500">백엔드 작업 5종 상태</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {["오늘 할 일 배정", "미완료 실패 처리", "AI 도움 준비", "최종 결과 계산", "푸시 알림 발송"].map(
                    (name) => (
                        <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 text-sm" key={name}>
                          <span>{name}</span>
                          <span className="flex items-center gap-1.5 text-emerald-600">
                      <i className="size-2 rounded-full bg-emerald-500" />
                      정상
                    </span>
                        </div>
                    )
                )}
              </div>
            </section>
          </div>
        </section>
      </AdminShell>
  );
}

function Metric({
                  icon: Icon,
                  title,
                  value,
                  detail,
                  tone,
                }: {
  icon: LucideIcon;
  title: string;
  value: string;
  detail: string;
  tone: "blue" | "emerald" | "violet";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
  };
  return (
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
          </div>
          <div className={`grid size-10 place-items-center rounded-xl ${colors[tone]}`}>
            <Icon size={20} />
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-500">{detail}</p>
      </section>
  );
}

function Status({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
      <div className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs text-slate-500">{title}</p>
        <p className="mt-1 text-xl font-bold">{value}</p>
        <p className="mt-1 text-[11px] text-slate-400">{sub}</p>
      </div>
  );
}