"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertTriangle,
    Bell,
    CheckCircle2,
    Clock,
    Download,
    FileSpreadsheet,
    Flag,
    Send,
    ShieldCheck,
} from "lucide-react";

// 신고 & 푸시 통계 샘플 데이터
const mockReportStats = [
    { date: "2026-09-17", reportsCount: 12, slaAvgMinutes: 24, pushSent: 1200, pushOpenRate: "32.1%" },
    { date: "2026-09-18", reportsCount: 15, slaAvgMinutes: 19, pushSent: 1500, pushOpenRate: "35.4%" },
    { date: "2026-09-19", reportsCount: 8, slaAvgMinutes: 15, pushSent: 800, pushOpenRate: "29.0%" },
    { date: "2026-09-20", reportsCount: 22, slaAvgMinutes: 28, pushSent: 2100, pushOpenRate: "41.2%" },
    { date: "2026-09-21", reportsCount: 18, slaAvgMinutes: 21, pushSent: 1400, pushOpenRate: "38.0%" },
    { date: "2026-09-22", reportsCount: 10, slaAvgMinutes: 17, pushSent: 1100, pushOpenRate: "33.5%" },
    { date: "2026-09-23", reportsCount: 14, slaAvgMinutes: 18, pushSent: 1240, pushOpenRate: "34.2%" },
];

export default function ReportsAndPushStatsPage() {
    const [stats] = useState(mockReportStats);

    return (
        <div>
            <PageHeader
                eyebrow="ANALYTICS & REPORTS"
                title="신고 & 푸시 통계"
                description="콘텐츠/유저 신고 처리 SLA 지표와 타깃 알림 푸시 메시지의 전송 성공률 및 오픈율 통계를 분석합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        신고/푸시 통계 CSV 다운로드
                    </button>
                }
            />

            {/* 요약 메트릭 */}
            <div className="grid gap-4 sm:grid-cols-4 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">주간 누적 신고 건수</span>
                        <Flag size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">99건</p>
                    <p className="text-[11px] text-emerald-600 mt-1">처리 완료율 97.0%</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">평균 신고 처리 SLA</span>
                        <Clock size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">18분</p>
                    <p className="text-[11px] text-blue-600 mt-1">목표 기준(30분) 이내 달성</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">주간 푸시 총 발송 수</span>
                        <Send size={16} className="text-amber-500" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">9,340건</p>
                    <p className="text-[11px] text-amber-600 mt-1">전송 성공률 99.8%</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">평균 푸시 오픈율</span>
                        <Bell size={16} className="text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">34.8%</p>
                    <p className="text-[11px] text-purple-600 mt-1">타깃 알림 반응도 상위권</p>
                </div>
            </div>

            {/* 일별 상세 데이터 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-xs font-bold text-slate-900">최근 7일간 신고 및 푸시 현황</h3>
                    <span className="text-[11px] text-slate-400 font-medium">단위: 건, 분, %</span>
                </div>
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">날짜</th>
                        <th className="p-4">신고 접수 건수</th>
                        <th className="p-4">평균 SLA 처리 시간</th>
                        <th className="p-4">푸시 발송 수</th>
                        <th className="p-4 text-right">푸시 오픈율</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {stats.map((row) => (
                        <tr key={row.date} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">{row.date}</td>
                            <td className="p-4 font-bold text-rose-600">{row.reportsCount}건</td>
                            <td className="p-4 font-medium text-slate-800">{row.slaAvgMinutes}분</td>
                            <td className="p-4 font-medium text-slate-800">{row.pushSent.toLocaleString()}건</td>
                            <td className="p-4 text-right font-bold text-blue-600">{row.pushOpenRate}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}