"use client";

import React from "react";
import { PageHeader } from "@/components/admin-shell";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  Flag,
  FolderKanban,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";

// 대시보드 KPI 메트릭 데이터
const kpiStats = [
  {
    label: "오늘 신규 가입자",
    value: "142명",
    change: "+12.5%",
    isUp: true,
    subText: "지난주 동요일 대비 증가",
  },
  {
    label: "일간 활성 사용자 (DAU)",
    value: "3,820명",
    change: "+5.2%",
    isUp: true,
    subText: "목표 달성률 108%",
  },
  {
    label: "진행 중인 크루 / 참여자",
    value: "84개 / 1,240명",
    change: "+3개",
    isUp: true,
    subText: "이번 주 신규 크루 3개",
  },
  {
    label: "신고 대기 건수",
    value: "3건",
    change: "-2건",
    isUp: false,
    subText: "평균 처리 SLA: 18분",
  },
];

// 최근 조치 이력
const recentActions = [
  {
    id: "ACT-001",
    admin: "최고 관리자",
    action: "회원 영구 정지",
    target: "매크로장인 (USR-003)",
    time: "10분 전",
  },
  {
    id: "ACT-002",
    admin: "김검수",
    action: "콘텐츠 숨김 처리",
    target: "체크인 피드 #40291",
    time: "25분 전",
  },
  {
    id: "ACT-003",
    admin: "최고 관리자",
    action: "긴급 공지 상단 고정",
    target: "서버 점검 안내 공지",
    time: "1시간 전",
  },
];

export default function DashboardPage() {
  return (
      <div>
        <PageHeader
            eyebrow="OVERVIEW & REAL-TIME METRICS"
            title="대시보드 Overview"
            description="CheckInClub의 실시간 주요 서비스 지표, 활성 사용자 추이 및 신고 처리 현황을 한눈에 파악합니다."
            action={
              <button className="flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition">
                <Download size={15} />
                지표 리포트 CSV 다운로드
              </button>
            }
        />

        {/* KPI 4종 수치 카드 */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
          {kpiStats.map((stat, idx) => (
              <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 transition"
              >
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-bold text-slate-500">{stat.label}</span>
                  <span
                      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          stat.isUp
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-rose-50 text-rose-600 border border-rose-100"
                      }`}
                  >
                {stat.change}
              </span>
                </div>
                <p className="mt-3 text-2xl font-extrabold text-slate-900">{stat.value}</p>
                <p className="mt-1 text-[11px] text-slate-400 font-medium">{stat.subText}</p>
              </div>
          ))}
        </div>

        {/* 대시보드 2단 레이아웃 (차트 / 실시간 위젯) */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* 주간 체크인 & 활성 사용자 추이 시각화 카드 */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">주간 활성 사용자 & 체크인 추이</h3>
                <p className="text-xs text-slate-400 mt-0.5">지난 7일간의 서비스 체크인 성공률 현황</p>
              </div>
              <span className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
              <TrendingUp size={14} className="text-emerald-600" />
              평균 성공률 89.2%
            </span>
            </div>

            {/* 간이 차트 시각화 바 */}
            <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-slate-100">
              {[
                { day: "월", val: 65 },
                { day: "화", val: 78 },
                { day: "수", val: 92 },
                { day: "목", val: 84 },
                { day: "금", val: 95 },
                { day: "토", val: 100 },
                { day: "일", val: 88 },
              ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <div
                        style={{ height: `${bar.val}%` }}
                        className="w-full max-w-[36px] rounded-t-xl bg-rose-600/90 group-hover:bg-rose-600 transition-all shadow-sm"
                    />
                    <span className="text-[11px] font-bold text-slate-500">{bar.day}</span>
                  </div>
              ))}
            </div>
          </div>

          {/* 실시간 위젯: 최근 관리자 조치 감사 로그 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <h3 className="text-sm font-bold text-slate-900">최근 관리자 조치</h3>
                <span className="text-[11px] font-bold text-rose-600">실시간 반영 중</span>
              </div>

              <div className="space-y-3">
                {recentActions.map((act) => (
                    <div
                        key={act.id}
                        className="rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">{act.admin}</span>
                        <span className="text-[10px] text-slate-400">{act.time}</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                    <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-100">
                      {act.action}
                    </span>
                        <span className="truncate text-slate-600 font-medium">{act.target}</span>
                      </div>
                    </div>
                ))}
              </div>
            </div>

            <a
                href="/admin/accounts"
                className="mt-4 flex items-center justify-center gap-1 text-xs font-bold text-slate-600 hover:text-rose-600 transition pt-3 border-t border-slate-100"
            >
              전체 감사 로그 확인하기 →
            </a>
          </div>
        </div>
      </div>
  );
}