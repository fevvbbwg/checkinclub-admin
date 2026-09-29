"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    CheckCircle2,
    Download,
    Flame,
    Target,
    Trophy,
} from "lucide-react";

// 체크인 & 완주율 통계 샘플 데이터
const mockCheckinStats = [
    { date: "2026-09-17", totalCheckins: 2840, successRate: "94.2%", raceCompletions: 45, photoProofRate: "88.1%" },
    { date: "2026-09-18", totalCheckins: 3120, successRate: "95.0%", raceCompletions: 52, photoProofRate: "89.5%" },
    { date: "2026-09-19", totalCheckins: 2950, successRate: "93.8%", raceCompletions: 48, photoProofRate: "87.0%" },
    { date: "2026-09-20", totalCheckins: 3480, successRate: "96.1%", raceCompletions: 64, photoProofRate: "91.2%" },
    { date: "2026-09-21", totalCheckins: 3520, successRate: "95.8%", raceCompletions: 58, photoProofRate: "90.4%" },
    { date: "2026-09-22", totalCheckins: 3610, successRate: "96.4%", raceCompletions: 71, photoProofRate: "92.0%" },
    { date: "2026-09-23", totalCheckins: 3820, successRate: "96.8%", raceCompletions: 84, photoProofRate: "92.5%" },
];

export default function CheckinStatsPage() {
    const [stats] = useState(mockCheckinStats);

    return (
        <div>
            <PageHeader
                eyebrow="ANALYTICS & REPORTS"
                title="체크인 & 완주율 통계"
                description="서비스 전체 일별 체크인 완료 건수, 인증 성공률, 레이스 완주 지표 및 이미지 사진 인증률을 분석합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        체크인 통계 CSV 다운로드
                    </button>
                }
            />

            {/* 요약 메트릭 */}
            <div className="grid gap-4 sm:grid-cols-4 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">오늘 총 체크인 수</span>
                        <CheckCircle2 size={16} className="text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">3,820건</p>
                    <p className="text-[11px] text-emerald-600 mt-1">지난주 대비 +12.4% 증가</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">평균 체크인 성공률</span>
                        <Target size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">96.8%</p>
                    <p className="text-[11px] text-blue-600 mt-1">위치 기반 검수 통과율 높음</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">오늘 레이스 완주자</span>
                        <Trophy size={16} className="text-amber-500" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">84명</p>
                    <p className="text-[11px] text-amber-600 mt-1">목표 완주 보상 지급 완료</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">사진 인증 첨부 비율</span>
                        <Flame size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">92.5%</p>
                    <p className="text-[11px] text-rose-600 mt-1">인증 퀄리티 지속 상승 중</p>
                </div>
            </div>

            {/* 일별 상세 데이터 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-xs font-bold text-slate-900">최근 7일간 체크인 및 완주 현황</h3>
                    <span className="text-[11px] text-slate-400 font-medium">단위: 건, 명, %</span>
                </div>
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">날짜</th>
                        <th className="p-4">총 체크인 수</th>
                        <th className="p-4">체크인 성공률</th>
                        <th className="p-4">사진 인증 첨부율</th>
                        <th className="p-4 text-right">레이스 최종 완주자</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {stats.map((row) => (
                        <tr key={row.date} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">{row.date}</td>
                            <td className="p-4 font-bold text-rose-600">{row.totalCheckins.toLocaleString()}건</td>
                            <td className="p-4 font-medium text-slate-800">{row.successRate}</td>
                            <td className="p-4 font-medium text-slate-800">{row.photoProofRate}</td>
                            <td className="p-4 text-right font-bold text-blue-600">{row.raceCompletions}명</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}