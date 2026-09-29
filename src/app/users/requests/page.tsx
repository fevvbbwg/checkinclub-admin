"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    CheckCircle2,
    Download,
    FileCheck,
    FileSpreadsheet,
    Search,
    Trash2,
    UserX,
} from "lucide-react";

// 사용자 데이터 내보내기 / 파기 요청 샘플 데이터 (3번 요구사항)
const mockDataRequests = [
    {
        id: "REQ-301",
        type: "데이터 파기(탈퇴)",
        userNickname: "탈퇴예정자01",
        userEmail: "delete_user01@checkinclub.com",
        requestedAt: "2026-09-22 10:15",
        status: "처리 대기",
        reason: "서비스 이용 종료로 인한 개인정보 파기 요청",
    },
    {
        id: "REQ-302",
        type: "개인정보 다운로드",
        userNickname: "러닝마스터",
        userEmail: "runner01@checkinclub.com",
        requestedAt: "2026-09-21 16:40",
        status: "발급 완료",
        reason: "본인 활동 데이터(체크인 이력) 소장용",
    },
];

export default function UserRequestsPage() {
    const [requests, setRequests] = useState(mockDataRequests);
    const [searchQuery, setSearchQuery] = useState("");

    const handleProcess = (id: string) => {
        if (confirm("해당 데이터 요청을 승인 및 처리하시겠습니까?")) {
            setRequests(
                requests.map((r) =>
                    r.id === id ? { ...r, status: "처리 완료" } : r
                )
            );
        }
    };

    const filteredRequests = requests.filter(
        (r) =>
            r.userNickname.includes(searchQuery) ||
            r.userEmail.includes(searchQuery) ||
            r.type.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="USER DATA PRIVACY & COMPLIANCE"
                title="데이터 내보내기 / 삭제 요청 관리"
                description="개인정보보호법에 따른 회원 데이터 다운로드 신청 및 탈퇴 회원의 데이터 완전 파기(삭제) 요청을 처리합니다."
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="요청자 닉네임, 이메일, 요청 유형 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 요청 목록 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">요청 ID / 유형</th>
                        <th className="p-4">요청 회원</th>
                        <th className="p-4">신청 사유</th>
                        <th className="p-4">신청 일시</th>
                        <th className="p-4">처리 상태</th>
                        <th className="p-4 text-right">조치</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredRequests.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.id}
                    </span>
                                    <span
                                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                            item.type.includes("파기")
                                                ? "bg-rose-50 text-rose-600 border border-rose-100"
                                                : "bg-blue-50 text-blue-600 border border-blue-100"
                                        }`}
                                    >
                      {item.type}
                    </span>
                                </div>
                            </td>
                            <td className="p-4">
                                <p className="font-bold text-slate-900">{item.userNickname}</p>
                                <p className="text-[10px] text-slate-400">{item.userEmail}</p>
                            </td>
                            <td className="p-4 font-medium text-slate-700 max-w-xs truncate">
                                {item.reason}
                            </td>
                            <td className="p-4 text-slate-400 font-medium">{item.requestedAt}</td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          item.status === "처리 완료" || item.status === "발급 완료"
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-amber-50 text-amber-600 border border-amber-100"
                      }`}
                  >
                    {item.status}
                  </span>
                            </td>
                            <td className="p-4 text-right">
                                {item.status === "처리 대기" ? (
                                    <button
                                        onClick={() => handleProcess(item.id)}
                                        className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-rose-700 transition"
                                    >
                                        <Trash2 size={13} />
                                        승인 및 데이터 파기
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