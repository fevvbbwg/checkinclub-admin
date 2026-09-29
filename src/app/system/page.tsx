"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Activity,
    CheckCircle2,
    Clock,
    Cpu,
    Database,
    Download,
    HardDrive,
    Play,
    RefreshCw,
    Search,
    Server,
    ShieldCheck,
} from "lucide-react";

// 시스템 스케줄러 샘플 데이터
const mockSchedulers = [
    {
        id: "SCH-001",
        name: "자정 자율 체크인 포인트 자동 집계",
        cronExpression: "0 0 * * *",
        lastRunAt: "2026-09-23 00:00:00",
        nextRunAt: "2026-09-24 00:00:00",
        status: "정상 가동 중",
        duration: "1.2초",
    },
    {
        id: "SCH-002",
        name: "유휴 크루 자동 탐지 및 정산 큐",
        cronExpression: "0 3 * * 1",
        lastRunAt: "2026-09-21 03:00:00",
        nextRunAt: "2026-09-28 03:00:00",
        status: "대기 중",
        duration: "4.8초",
    },
    {
        id: "SCH-003",
        name: "탈퇴 회원 개인정보 완전 파기 딜레이 큐",
        cronExpression: "0 */6 * * *",
        lastRunAt: "2026-09-23 18:00:00",
        nextRunAt: "2026-09-24 00:00:00",
        status: "정상 가동 중",
        duration: "0.5초",
    },
];

export default function SystemSchedulerPage() {
    const [schedulers, setSchedulers] = useState(mockSchedulers);

    const handleRunManual = (id: string) => {
        alert("스케줄러 수동 즉시 실행 작업이 요청되었습니다.");
    };

    return (
        <div>
            <PageHeader
                eyebrow="SYSTEM & INFRASTRUCTURE"
                title="시스템 & 스케줄러 관리"
                description="백엔드 서버 배치 프로세스, Cron 스케줄러 가동 상태 및 시스템 서버 리소스 메트릭을 모니터링합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition">
                        <RefreshCw size={15} />
                        시스템 상태 새로고침
                    </button>
                }
            />

            {/* 시스템 서버 인프라 메트릭 */}
            <div className="grid gap-4 sm:grid-cols-4 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">API 서버 CPU 사용률</span>
                        <Cpu size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">14.2%</p>
                    <p className="text-[11px] text-emerald-600 mt-1">안정적 상태 유지 중</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">메모리 (RAM) 사용량</span>
                        <Server size={16} className="text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">4.2 GB / 16 GB</p>
                    <p className="text-[11px] text-purple-600 mt-1">사용률 26.2%</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">데이터베이스 커넥션</span>
                        <Database size={16} className="text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">18 / 100</p>
                    <p className="text-[11px] text-emerald-600 mt-1">응답 속도: 2.1ms</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">스토리지 용량</span>
                        <HardDrive size={16} className="text-slate-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">128 GB / 500 GB</p>
                    <p className="text-[11px] text-slate-400 mt-1">여유 공간 충분</p>
                </div>
            </div>

            {/* 스케줄러 목록 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-xs font-bold text-slate-900">백그라운드 배치 스케줄러 현황</h3>
                    <span className="text-[11px] text-slate-400 font-medium">총 {schedulers.length}개 작동 중</span>
                </div>
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">스케줄러 작업명 / ID</th>
                        <th className="p-4">Cron 주기</th>
                        <th className="p-4">최근 실행일시 / 소요시간</th>
                        <th className="p-4">다음 예정 일시</th>
                        <th className="p-4">가동 상태</th>
                        <th className="p-4 text-right">수동 조치</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {schedulers.map((sch) => (
                        <tr key={sch.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <p className="text-xs font-bold text-slate-900">{sch.name}</p>
                                <p className="text-[10px] text-slate-400 font-normal">{sch.id}</p>
                            </td>
                            <td className="p-4 font-mono font-bold text-slate-700">
                                {sch.cronExpression}
                            </td>
                            <td className="p-4 font-medium text-slate-800">
                                <p>{sch.lastRunAt}</p>
                                <p className="text-[10px] text-slate-400 font-normal">소요: {sch.duration}</p>
                            </td>
                            <td className="p-4 text-slate-400 font-medium">{sch.nextRunAt}</td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          sch.status === "정상 가동 중"
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-blue-50 text-blue-600 border border-blue-100"
                      }`}
                  >
                    <CheckCircle2 size={12} />
                      {sch.status}
                  </span>
                            </td>
                            <td className="p-4 text-right">
                                <button
                                    onClick={() => handleRunManual(sch.id)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm"
                                >
                                    <Play size={12} className="text-emerald-600" />
                                    즉시 실행
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}