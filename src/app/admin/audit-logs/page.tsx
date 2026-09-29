"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Clock,
    Download,
    Filter,
    History,
    Search,
    ShieldAlert,
} from "lucide-react";

// 조치 감사 로그 상세 샘플 데이터
const mockAuditLogs = [
    {
        id: "LOG-9921",
        adminName: "최고 관리자",
        adminEmail: "admin@checkinclub.com",
        action: "회원 영구 정지",
        target: "매크로장인 (USR-003)",
        reason: "비정상 어뷰징 매크로 반복 탐지",
        timestamp: "2026-09-23 12:15:30",
        ipAddress: "192.168.1.45",
    },
    {
        id: "LOG-9920",
        adminName: "김검수",
        adminEmail: "reviewer01@checkinclub.com",
        action: "콘텐츠 숨김 처리",
        target: "체크인 피드 #40291",
        reason: "부적절한 광고/스팸 이미지 포함",
        timestamp: "2026-09-23 11:50:12",
        ipAddress: "192.168.1.82",
    },
    {
        id: "LOG-9919",
        adminName: "최고 관리자",
        adminEmail: "admin@checkinclub.com",
        action: "관리자 권한 변경",
        target: "김검수 (ADM-002)",
        reason: "검토자 권한 신규 부여",
        timestamp: "2026-09-23 09:30:00",
        ipAddress: "192.168.1.45",
    },
    {
        id: "LOG-9918",
        adminName: "이운영",
        adminEmail: "operator01@checkinclub.com",
        action: "크루 강제 해산",
        target: "어뷰징 포인트 크루 (CRW-102)",
        reason: "유령 계정 포인트 부정 수급",
        timestamp: "2026-09-22 17:10:44",
        ipAddress: "211.104.12.9",
    },
];

export default function AuditLogsPage() {
    const [logs] = useState(mockAuditLogs);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredLogs = logs.filter(
        (l) =>
            l.adminName.includes(searchQuery) ||
            l.action.includes(searchQuery) ||
            l.target.includes(searchQuery) ||
            l.reason.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="ADMIN AUTHENTICATION & AUDIT"
                title="조치 감사 로그 (Audit Logs)"
                description="관리자에 의해 실행된 모든 중요 조치(회원 제재, 콘텐츠 삭제, 권한 변경 등)의 수행 기록과 감사 트레일을 추적합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        감사 로그 CSV 다운로드
                    </button>
                }
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="관리자명, 조치 내용, 대상, 사유 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 감사 로그 카드 리스트 */}
            <div className="space-y-3">
                {filteredLogs.map((log) => (
                    <div
                        key={log.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-slate-300 transition"
                    >
                        <div className="flex items-center gap-3.5">
                            <div className="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-600 font-bold text-xs">
                                <History size={18} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-xs">
                    {log.adminName} ({log.adminEmail})
                  </span>
                                    <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-100">
                    {log.action}
                  </span>
                                </div>
                                <p className="mt-1 text-xs text-slate-600 font-medium">
                                    조치 대상: <b className="text-slate-900">{log.target}</b> | 사유:{" "}
                                    <span className="text-slate-500">{log.reason}</span>
                                </p>
                            </div>
                        </div>

                        <div className="text-right text-xs text-slate-400">
                            <p className="font-medium text-slate-700">{log.timestamp}</p>
                            <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                                IP: {log.ipAddress}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}