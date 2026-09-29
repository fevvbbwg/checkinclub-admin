"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertTriangle,
    Ban,
    Clock,
    Download,
    Filter,
    RefreshCw,
    Search,
    ShieldAlert,
    XCircle,
} from "lucide-react";

// 비정상 체크인 탐지 샘플 데이터
const mockAbnormalLogs = [
    {
        id: "ABN-801",
        userNickname: "매크로장인",
        userId: "USR-003",
        goalTitle: "2026 가을맞이 30일 연속 체크인 레이스",
        pattern: "1초 간격 연속 체크인 (매크로)",
        detectedAt: "2026-09-23 12:14:02",
        ipAddress: "192.168.1.45",
        status: "체크인 무효화 완료",
        riskScore: "98점 (위험)",
    },
    {
        id: "ABN-802",
        userNickname: "스피드스터",
        userId: "USR-088",
        goalTitle: "주말 러닝 10km 달성 미션",
        pattern: "GPS 위치 이동 속도 비정상 (시속 120km/h)",
        detectedAt: "2026-09-22 18:30:11",
        ipAddress: "211.202.14.88",
        status: "검토 대기",
        riskScore: "85점 (경고)",
    },
];

export default function AbnormalGoalsPage() {
    const [logs, setLogs] = useState(mockAbnormalLogs);
    const [searchQuery, setSearchQuery] = useState("");

    const handleInvalidate = (id: string) => {
        if (confirm("해당 비정상 체크인 기록을 즉시 무효화하시겠습니까?")) {
            setLogs(
                logs.map((l) =>
                    l.id === id ? { ...l, status: "체크인 무효화 완료" } : l
                )
            );
        }
    };

    const filteredLogs = logs.filter(
        (l) =>
            l.userNickname.includes(searchQuery) ||
            l.goalTitle.includes(searchQuery) ||
            l.pattern.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="GOALS & ANOMALY DETECTION"
                title="비정상 체크인 탐지"
                description="위치 위변조, 자동 매크로 프로그램, 짧은 시간 내 다중 체크인 등 비정상 레이스 참여건을 탐지 및 무효화합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        이상 탐지 로그 CSV 다운로드
                    </button>
                }
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="유저 닉네임, 레이스 제목, 탐지 패턴 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 비정상 로그 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">유저 / ID</th>
                        <th className="p-4">대상 레이스</th>
                        <th className="p-4">탐지된 비정상 패턴</th>
                        <th className="p-4">의심 점수 / 탐지시간</th>
                        <th className="p-4">처리 상태</th>
                        <th className="p-4 text-right">조치</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <p className="text-xs font-bold text-slate-900">{log.userNickname}</p>
                                <p className="text-[10px] text-slate-400 font-normal">{log.userId}</p>
                            </td>
                            <td className="p-4 font-medium text-slate-800 max-w-xs truncate">
                                {log.goalTitle}
                            </td>
                            <td className="p-4">
                  <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-600 border border-rose-100">
                    <AlertTriangle size={12} />
                      {log.pattern}
                  </span>
                            </td>
                            <td className="p-4">
                                <p className="font-bold text-rose-600">{log.riskScore}</p>
                                <p className="text-[10px] text-slate-400">{log.detectedAt}</p>
                            </td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          log.status.includes("완료")
                              ? "bg-slate-100 text-slate-600"
                              : "bg-amber-50 text-amber-600 border border-amber-100"
                      }`}
                  >
                    {log.status}
                  </span>
                            </td>
                            <td className="p-4 text-right">
                                {log.status === "검토 대기" ? (
                                    <button
                                        onClick={() => handleInvalidate(log.id)}
                                        className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-rose-700 transition"
                                    >
                                        <XCircle size={13} />
                                        체크인 무효화
                                    </button>
                                ) : (
                                    <span className="text-[11px] text-slate-400 font-medium">조치 완료</span>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}