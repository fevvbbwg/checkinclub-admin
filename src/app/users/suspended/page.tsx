"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertTriangle,
    Ban,
    Clock,
    Download,
    Filter,
    RotateCcw,
    Search,
    UserX,
} from "lucide-react";

// 제재 및 정지 회원 샘플 데이터
const mockSuspendedUsers = [
    {
        id: "USR-002",
        nickname: "악플러007",
        email: "baduser@checkinclub.com",
        suspendedAt: "2026-09-20 14:10",
        suspendedUntil: "2026-10-04 (14일 정지)",
        reason: "타 유저 지속적 욕설 및 비방 (신고 3회 누적)",
        status: "일시 정지",
        admin: "김검수",
    },
    {
        id: "USR-003",
        nickname: "매크로장인",
        email: "macro_bot@checkinclub.com",
        suspendedAt: "2026-09-23 12:15",
        suspendedUntil: "영구 차단",
        reason: "비정상 어뷰징 매크로 프로그램 사용 탐지",
        status: "영구 정지",
        admin: "최고 관리자",
    },
];

export default function SuspendedUsersPage() {
    const [users, setUsers] = useState(mockSuspendedUsers);
    const [searchQuery, setSearchQuery] = useState("");

    const handleUnban = (id: string) => {
        if (confirm("해당 회원의 제재를 해제하고 활성 상태로 복구하시겠습니까?")) {
            setUsers(users.filter((u) => u.id !== id));
            alert("제재가 해제되었습니다.");
        }
    };

    const filteredUsers = users.filter(
        (u) =>
            u.nickname.includes(searchQuery) ||
            u.email.includes(searchQuery) ||
            u.id.includes(searchQuery) ||
            u.reason.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="USER MANAGEMENT"
                title="제재 & 정지 회원 관리"
                description="이용약관 위반 및 어뷰징으로 인해 일시 정지 또는 영구 정지된 회원 목록을 관리하고 해제 조치를 진행합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        제재 회원 목록 CSV 다운로드
                    </button>
                }
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="닉네임, 이메일, 제재 사유 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 정지 회원 목록 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">회원 정보</th>
                        <th className="p-4">제재 상태</th>
                        <th className="p-4">제재 사유</th>
                        <th className="p-4">정지 처리일 / 만료일</th>
                        <th className="p-4">담당 관리자</th>
                        <th className="p-4 text-right">제재 해제</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2.5">
                                    <div className="grid size-8 place-items-center rounded-lg bg-rose-600 text-xs font-bold text-white">
                                        {user.nickname[0]}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-900">{user.nickname}</p>
                                        <p className="text-[10px] text-slate-400 font-normal">{user.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          user.status === "일시 정지"
                              ? "bg-amber-50 text-amber-600 border border-amber-100"
                              : "bg-rose-50 text-rose-600 border border-rose-100"
                      }`}
                  >
                    {user.status === "일시 정지" ? <Ban size={12} /> : <UserX size={12} />}
                      {user.status}
                  </span>
                            </td>
                            <td className="p-4 font-medium text-slate-800 max-w-xs truncate">
                                {user.reason}
                            </td>
                            <td className="p-4">
                                <p className="font-medium text-slate-800">{user.suspendedUntil}</p>
                                <p className="text-[10px] text-slate-400">처리일: {user.suspendedAt}</p>
                            </td>
                            <td className="p-4 font-medium text-slate-600">{user.admin}</td>
                            <td className="p-4 text-right">
                                <button
                                    onClick={() => handleUnban(user.id)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm"
                                >
                                    <RotateCcw size={13} className="text-emerald-600" />
                                    제재 해제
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