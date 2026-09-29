"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Activity,
    ArrowUpRight,
    Calendar,
    Download,
    FileSpreadsheet,
    TrendingUp,
    UserCheck,
    Users,
} from "lucide-react";

// 회원 및 활성 지표 통계 샘플 데이터
const mockUserStats = [
    { date: "2026-09-17", newUsers: 120, dau: 3420, mau: 14100, retentionDay1: "42.1%" },
    { date: "2026-09-18", newUsers: 135, dau: 3510, mau: 14120, retentionDay1: "44.5%" },
    { date: "2026-09-19", newUsers: 110, dau: 3380, mau: 14150, retentionDay1: "41.0%" },
    { date: "2026-09-20", newUsers: 155, dau: 3690, mau: 14180, retentionDay1: "46.2%" },
    { date: "2026-09-21", newUsers: 140, dau: 3750, mau: 14200, retentionDay1: "45.0%" },
    { date: "2026-09-22", newUsers: 162, dau: 3810, mau: 14220, retentionDay1: "47.8%" },
    { date: "2026-09-23", newUsers: 142, dau: 3820, mau: 14250, retentionDay1: "48.1%" },
];

export default function UserStatsPage() {
    const [stats] = useState(mockUserStats);

    return (
        <div>
            <PageHeader
                eyebrow="ANALYTICS & REPORTS"
                title="회원 & 활성 지표 통계"
                description="CheckInClub의 신규 회원 가입 추이, 일간/월간 활성 유저(DAU/MAU) 수치 및 리텐션 지표를 분석합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        통계 데이터 CSV 다운로드
                    </button>
                }
            />

            {/* 핵심 지표 카운터 */}
            <div className="grid gap-4 sm:grid-cols-4 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">총 누적 회원 수</span>
                        <Users size={16} className="text-slate-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">14,250명</p>
                    <p className="text-[11px] text-emerald-600 mt-1">지난달 대비 +8.4% 증가</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">일간 활성 사용자 (DAU)</span>
                        <Activity size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">3,820명</p>
                    <p className="text-[11px] text-blue-600 mt-1">DAU / MAU 비율: 26.8%</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">월간 활성 사용자 (MAU)</span>
                        <UserCheck size={16} className="text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">14,250명</p>
                    <p className="text-[11px] text-emerald-600 mt-1">목표 대비 112% 달성</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">Day 1 리텐션 평균</span>
                        <TrendingUp size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">48.1%</p>
                    <p className="text-[11px] text-rose-600 mt-1">업계 평균 상회 (+5.2%)</p>
                </div>
            </div>

            {/* 일별 통계 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-xs font-bold text-slate-900">최근 7일간 회원 지표 상세</h3>
                    <span className="text-[11px] text-slate-400 font-medium">단위: 명, %</span>
                </div>
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">날짜</th>
                        <th className="p-4">신규 가입자</th>
                        <th className="p-4">일간 활성 사용자 (DAU)</th>
                        <th className="p-4">월간 활성 사용자 (MAU)</th>
                        <th className="p-4 text-right">Day 1 리텐션율</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {stats.map((row) => (
                        <tr key={row.date} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">{row.date}</td>
                            <td className="p-4 font-bold text-rose-600">+{row.newUsers}명</td>
                            <td className="p-4 font-medium text-slate-800">{row.dau.toLocaleString()}명</td>
                            <td className="p-4 font-medium text-slate-800">{row.mau.toLocaleString()}명</td>
                            <td className="p-4 text-right font-bold text-blue-600">{row.retentionDay1}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}