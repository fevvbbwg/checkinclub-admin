"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Award,
    CheckCircle2,
    Download,
    Filter,
    Flame,
    Search,
    Target,
    Trophy,
    Users,
} from "lucide-react";

// 목표 & 레이스 샘플 데이터
const mockGoals = [
    {
        id: "GOL-501",
        title: "2026 가을맞이 30일 연속 체크인 레이스",
        category: "시즌 레이스",
        participantsCount: 420,
        completionRate: "78.4%",
        status: "진행 중",
        startDate: "2026-09-01",
        endDate: "2026-09-30",
        rewardPoint: "5,000 P",
    },
    {
        id: "GOL-502",
        title: "주말 러닝 10km 달성 미션",
        category: "주간 목표",
        participantsCount: 185,
        completionRate: "91.2%",
        status: "진행 중",
        startDate: "2026-09-21",
        endDate: "2026-09-27",
        rewardPoint: "1,000 P",
    },
    {
        id: "GOL-503",
        title: "8월 습관 형성 챌린지",
        category: "시즌 레이스",
        participantsCount: 650,
        completionRate: "82.0%",
        status: "종료됨",
        startDate: "2026-08-01",
        endDate: "2026-08-31",
        rewardPoint: "10,000 P",
    },
];

export default function GoalsPage() {
    const [goals] = useState(mockGoals);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredGoals = goals.filter(
        (g) =>
            g.title.includes(searchQuery) ||
            g.category.includes(searchQuery) ||
            g.id.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="GOALS & RACE MONITORING"
                title="목표 달성 현황"
                description="서비스 내 개설된 목표 및 레이스 챌린지별 유저 참여율, 달성 성공률 및 보상 포인트를 관리합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        달성 데이터 CSV 내보내기
                    </button>
                }
            />

            {/* 요약 메트릭 */}
            <div className="grid gap-4 sm:grid-cols-3 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">진행 중인 레이스</span>
                        <Trophy size={16} className="text-amber-500" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">2개</p>
                    <p className="text-[11px] text-emerald-600 mt-1">총 605명 동시 참여 중</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">평균 레이스 완주율</span>
                        <Target size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">83.8%</p>
                    <p className="text-[11px] text-slate-400 mt-1">지난달 대비 +4.2% 상승</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">누적 지급 보상 포인트</span>
                        <Award size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">2,450,000 P</p>
                    <p className="text-[11px] text-slate-400 mt-1">포인트 지급 정상 처리 중</p>
                </div>
            </div>

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="레이스 명칭, 카테고리, ID 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 목표 목록 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">목표 / 레이스명</th>
                        <th className="p-4">카테고리</th>
                        <th className="p-4">참여 유저 수</th>
                        <th className="p-4">현재 완주/달성률</th>
                        <th className="p-4">진행 기간</th>
                        <th className="p-4">달성 보상</th>
                        <th className="p-4 text-right">상태</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredGoals.map((goal) => (
                        <tr key={goal.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                      {goal.id}
                    </span>
                                    <span className="text-xs font-bold text-slate-900">
                      {goal.title}
                    </span>
                                </div>
                            </td>
                            <td className="p-4 font-medium text-slate-600">{goal.category}</td>
                            <td className="p-4 font-bold text-slate-800">
                                {goal.participantsCount}명
                            </td>
                            <td className="p-4 font-bold text-blue-600">
                                {goal.completionRate}
                            </td>
                            <td className="p-4 text-slate-400 font-medium">
                                {goal.startDate} ~ {goal.endDate}
                            </td>
                            <td className="p-4 font-bold text-rose-600">
                                {goal.rewardPoint}
                            </td>
                            <td className="p-4 text-right">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          goal.status === "진행 중"
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-slate-100 text-slate-500"
                      }`}
                  >
                    {goal.status}
                  </span>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}