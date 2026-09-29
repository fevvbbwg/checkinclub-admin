"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertCircle,
    AlertTriangle,
    Ban,
    Clock,
    Crown,
    Download,
    Filter,
    Search,
    ShieldAlert,
    Trash2,
    UserMinus,
} from "lucide-react";

// 비정상/유휴 크루 샘플 데이터
const mockInactiveCrews = [
    {
        id: "CRW-102",
        name: "어뷰징 포인트 크루",
        leader: "매크로장인 (USR-003)",
        memberCount: 8,
        type: "비정상 어뷰징 탐지",
        reason: "동일 IP에서 다수 매크로 계정의 즉시 체크인 반복",
        lastActiveAt: "2026-09-23 12:00",
        checkinRate: "12%",
        riskLevel: "위험",
    },
    {
        id: "CRW-104",
        name: "유휴 정적 크루",
        leader: "잠자는사자 (USR-099)",
        memberCount: 3,
        type: "유휴 정적 크루",
        reason: "최근 60일간 크루 내 체크인 활동 및 피드 작성 0건",
        lastActiveAt: "2026-07-01 09:12",
        checkinRate: "0%",
        riskLevel: "경고",
    },
];

export default function InactiveCrewsPage() {
    const [crews, setCrews] = useState(mockInactiveCrews);
    const [searchQuery, setSearchQuery] = useState("");

    const handleDisband = (id: string) => {
        if (confirm("해당 비정상/유휴 크루를 강제 해산 및 정원 정리하시겠습니까?")) {
            setCrews(crews.filter((c) => c.id !== id));
            alert("크루가 강제 해산 처리되었습니다.");
        }
    };

    const filteredCrews = crews.filter(
        (c) =>
            c.name.includes(searchQuery) ||
            c.leader.includes(searchQuery) ||
            c.reason.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="CREW MANAGEMENT & ANOMALY"
                title="비정상 / 유휴 크루 관리"
                description="체크인 활동이 장기간 중단된 유휴 크루와 부정 포인트 수급이 의심되는 비정상 크루를 제재 및 해산 조치합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        리스크 크루 데이터 CSV 다운로드
                    </button>
                }
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="크루명, 리더, 위험 탐지 사유 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 리스크 크루 목록 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">크루명 / ID</th>
                        <th className="p-4">유형 / 리스크 레벨</th>
                        <th className="p-4">탐지 및 리스크 사유</th>
                        <th className="p-4">최근 활동일 / 달성률</th>
                        <th className="p-4">크루 리더</th>
                        <th className="p-4 text-right">강제 조치</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredCrews.map((crew) => (
                        <tr key={crew.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                      {crew.id}
                    </span>
                                    <span className="text-xs font-bold text-slate-900">
                      {crew.name}
                    </span>
                                </div>
                            </td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          crew.riskLevel === "위험"
                              ? "bg-rose-50 text-rose-600 border border-rose-100"
                              : "bg-amber-50 text-amber-600 border border-amber-100"
                      }`}
                  >
                    <AlertTriangle size={12} />
                      {crew.type} ({crew.riskLevel})
                  </span>
                            </td>
                            <td className="p-4 font-medium text-slate-800 max-w-xs truncate">
                                {crew.reason}
                            </td>
                            <td className="p-4">
                                <p className="font-bold text-slate-800">
                                    평균 달성률 {crew.checkinRate}
                                </p>
                                <p className="text-[10px] text-slate-400">
                                    최근활동: {crew.lastActiveAt}
                                </p>
                            </td>
                            <td className="p-4 font-medium text-slate-600">
                                {crew.leader}
                            </td>
                            <td className="p-4 text-right">
                                <button
                                    onClick={() => handleDisband(crew.id)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-rose-700 transition"
                                >
                                    <UserMinus size={13} />
                                    크루 강제 해산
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