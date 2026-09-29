"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Activity,
    AlertTriangle,
    Bot,
    Brain,
    CheckCircle2,
    Cpu,
    Download,
    Eye,
    Filter,
    RefreshCw,
    Search,
    ShieldCheck,
    Zap,
} from "lucide-react";

// AI 모니터링 로그 샘플 데이터
const mockAiLogs = [
    {
        id: "AI-1092",
        targetType: "체크인 이미지",
        targetId: "CHK-40290",
        detectedLabel: "유해성/광고 이미지 탐지",
        confidence: "98.4%",
        actionTaken: "자동 숨김 처리",
        createdAt: "2026-09-23 12:15:02",
        status: "정상 감지",
    },
    {
        id: "AI-1091",
        targetType: "피드 텍스트",
        targetId: "CHK-40285",
        detectedLabel: "도배/스팸 링크 감지",
        confidence: "92.1%",
        actionTaken: "검수 대기 큐 이동",
        createdAt: "2026-09-23 11:30:45",
        status: "정상 감지",
    },
    {
        id: "AI-1090",
        targetType: "크루 소개글",
        targetId: "CRW-102",
        detectedLabel: "어뷰징 부적절 키워드",
        confidence: "88.7%",
        actionTaken: "경고 메시지 발송",
        createdAt: "2026-09-23 09:12:18",
        status: "관리자 재검토 필요",
    },
];

export default function AiMonitoringPage() {
    const [logs] = useState(mockAiLogs);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredLogs = logs.filter(
        (l) =>
            l.targetType.includes(searchQuery) ||
            l.detectedLabel.includes(searchQuery) ||
            l.targetId.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="SYSTEM & AI MODERATION"
                title="AI 모니터링 & 자동 검수"
                description="실시간으로 업로드되는 체크인 피드, 이미지, 크루 소개글에 대한 AI 유해성 탐지 모델 및 자동 조치 이력을 추적합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        AI 검수 데이터 CSV 다운로드
                    </button>
                }
            />

            {/* AI 모델 메트릭 */}
            <div className="grid gap-4 sm:grid-cols-4 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">AI 필터링 모델 상태</span>
                        <Cpu size={16} className="text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">정상 가동 중</p>
                    <p className="text-[11px] text-emerald-600 mt-1">평균 응답 속도: 142ms</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">오늘 AI 자동 검수 건수</span>
                        <Zap size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">3,820건</p>
                    <p className="text-[11px] text-slate-400 mt-1">실시간 전수 검사 100%</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">자동 차단/숨김 건수</span>
                        <ShieldCheck size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">12건</p>
                    <p className="text-[11px] text-rose-600 mt-1">부적절 콘텐츠 즉시 차단</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">AI 모델 정밀도 (Precision)</span>
                        <Brain size={16} className="text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">98.2%</p>
                    <p className="text-[11px] text-purple-600 mt-1">오탐지율 1.8% 미만 유지</p>
                </div>
            </div>

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="대상 유형, 탐지 라벨, 대상 ID 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* AI 검수 이력 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">검수 대상 / ID</th>
                        <th className="p-4">AI 탐지 라벨</th>
                        <th className="p-4">신뢰도 Score</th>
                        <th className="p-4">AI 자동 조치 내용</th>
                        <th className="p-4">탐지 일시</th>
                        <th className="p-4 text-right">상태</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <p className="text-xs font-bold text-slate-900">{log.targetType}</p>
                                <p className="text-[10px] text-slate-400 font-normal">{log.targetId}</p>
                            </td>
                            <td className="p-4 font-medium text-slate-800">
                  <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-600 border border-rose-100">
                    <AlertTriangle size={12} />
                      {log.detectedLabel}
                  </span>
                            </td>
                            <td className="p-4 font-extrabold text-blue-600">{log.confidence}</td>
                            <td className="p-4 font-medium text-slate-700">{log.actionTaken}</td>
                            <td className="p-4 text-slate-400 font-medium">{log.createdAt}</td>
                            <td className="p-4 text-right">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          log.status === "정상 감지"
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-amber-50 text-amber-600 border border-amber-100"
                      }`}
                  >
                    {log.status}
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