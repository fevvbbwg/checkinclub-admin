"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Award,
    Coins,
    Download,
    Filter,
    MinusCircle,
    PlusCircle,
    RotateCcw,
    Search,
    ShieldAlert,
} from "lucide-react";

// 포인트/경험치 보정 샘플 데이터
const mockPointLogs = [
    {
        id: "PNT-301",
        userNickname: "러닝마스터",
        userId: "USR-001",
        type: "수동 지급 (+)",
        amount: "+1,000 P",
        reason: "시스템 이벤트 오류 보상 포인트 지급",
        adminName: "최고 관리자",
        createdAt: "2026-09-23 14:20",
    },
    {
        id: "PNT-302",
        userNickname: "매크로장인",
        userId: "USR-003",
        type: "강제 회수 (-)",
        amount: "-5,000 P",
        reason: "비정상 매크로 어뷰징 포인트 회수 조치",
        adminName: "김검수",
        createdAt: "2026-09-23 12:16",
    },
];

export default function PointsAdjustmentPage() {
    const [logs, setLogs] = useState(mockPointLogs);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredLogs = logs.filter(
        (l) =>
            l.userNickname.includes(searchQuery) ||
            l.reason.includes(searchQuery) ||
            l.adminName.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="GOALS & REWARD SYSTEM"
                title="포인트 / 경험치 보정"
                description="이벤트 누락 보상 및 시스템 오류로 인한 포인트 수동 지급, 어뷰징 계정의 보상 강제 회수를 관리합니다."
                action={
                    <button
                        onClick={() => alert("포인트/경험치 수동 보정 모달을 엽니다.")}
                        className="flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition"
                    >
                        <PlusCircle size={15} />
                        포인트 / 경험치 수동 보정
                    </button>
                }
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="유저 닉네임, 사유, 담당 관리자 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 보정 이력 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">대상 유저</th>
                        <th className="p-4">보정 유형</th>
                        <th className="p-4">변동 수치</th>
                        <th className="p-4">보정 및 지급/회수 사유</th>
                        <th className="p-4">담당 관리자</th>
                        <th className="p-4 text-right">처리 일시</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <p className="text-xs font-bold text-slate-900">{log.userNickname}</p>
                                <p className="text-[10px] text-slate-400 font-normal">{log.userId}</p>
                            </td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          log.type.includes("(+)")
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-rose-50 text-rose-600 border border-rose-100"
                      }`}
                  >
                    {log.type.includes("(+)") ? (
                        <PlusCircle size={12} />
                    ) : (
                        <MinusCircle size={12} />
                    )}
                      {log.type}
                  </span>
                            </td>
                            <td
                                className={`p-4 font-extrabold text-sm ${
                                    log.amount.startsWith("+") ? "text-emerald-600" : "text-rose-600"
                                }`}
                            >
                                {log.amount}
                            </td>
                            <td className="p-4 font-medium text-slate-800 max-w-xs truncate">
                                {log.reason}
                            </td>
                            <td className="p-4 font-medium text-slate-600">{log.adminName}</td>
                            <td className="p-4 text-right text-slate-400 font-medium">
                                {log.createdAt}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}