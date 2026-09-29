"use client";

import React from "react";
import { PageHeader } from "@/components/admin-shell";
import { Clock, ShieldCheck, UserCheck, AlertCircle } from "lucide-react";

export default function ReportSlaPage() {
    return (
        <div>
            <PageHeader
                eyebrow="MODERATION & SLA"
                title="SLA & 담당자 배정"
                description="신고 처리 권장 시간(SLA) 기준 및 검수 담당자 배정 현황을 관리합니다."
            />

            <div className="grid gap-4 sm:grid-cols-3 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">평균 처리 시간</span>
                        <Clock size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">18분</p>
                    <p className="text-[11px] text-emerald-600 mt-1">목표 기준(30분) 준수 중</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">SLA 이행률</span>
                        <ShieldCheck size={16} className="text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">98.4%</p>
                    <p className="text-[11px] text-slate-400 mt-1">지난 7일 기준</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">대기 중 지연 건수</span>
                        <AlertCircle size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-rose-600">0건</p>
                    <p className="text-[11px] text-slate-400 mt-1">SLA 초과 임박 건 없음</p>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 mb-4">운영 검수 담당자 배정 현황</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="grid size-9 place-items-center rounded-lg bg-slate-800 text-xs font-bold text-white">
                                A1
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">최고 관리자 (admin)</p>
                                <p className="text-xs text-slate-400">담당 영역: 전체 신고 및 긴급 제재</p>
                            </div>
                        </div>
                        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-600 border border-emerald-100">
              온라인 (처리 가능)
            </span>
                    </div>
                </div>
            </div>
        </div>
    );
}