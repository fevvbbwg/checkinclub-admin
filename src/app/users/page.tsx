"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Ban,
    CheckCircle2,
    ChevronRight,
    Download,
    Filter,
    MoreVertical,
    RotateCcw,
    Search,
    Shield,
    UserCheck,
    UserX,
    X,
} from "lucide-react";

// 회원 샘플 데이터 (3번 요구사항 체계적 반영)
const mockUsers = [
    {
        id: "USR-001",
        nickname: "러닝마스터",
        email: "runner01@checkinclub.com",
        phone: "010-1234-5678",
        createdAt: "2026-01-15",
        status: "활성",
        role: "일반유저",
        crewName: "새벽 러닝 크루",
        checkinCount: 142,
        warningCount: 0,
    },
    {
        id: "USR-002",
        nickname: "악플러007",
        email: "baduser@checkinclub.com",
        phone: "010-9876-5432",
        createdAt: "2026-03-02",
        status: "일시 정지",
        role: "일반유저",
        crewName: "-",
        checkinCount: 12,
        warningCount: 3,
    },
    {
        id: "USR-003",
        nickname: "매크로장인",
        email: "macro_bot@checkinclub.com",
        phone: "010-5555-4444",
        createdAt: "2026-05-20",
        status: "영구 정지",
        role: "일반유저",
        crewName: "어뷰징 크루",
        checkinCount: 300,
        warningCount: 5,
    },
    {
        id: "USR-004",
        nickname: "최고운영자",
        email: "admin@checkinclub.com",
        phone: "010-0000-0000",
        createdAt: "2025-12-01",
        status: "활성",
        role: "슈퍼관리자",
        crewName: "운영팀 크루",
        checkinCount: 88,
        warningCount: 0,
    },
];

export default function UsersPage() {
    const [users, setUsers] = useState(mockUsers);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("전체");
    const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);

    // 필터링 로직
    const filteredUsers = users.filter((u) => {
        const matchesQuery =
            u.nickname.includes(searchQuery) ||
            u.email.includes(searchQuery) ||
            u.phone.includes(searchQuery) ||
            u.id.includes(searchQuery);

        const matchesStatus =
            selectedStatus === "전체" ? true : u.status === selectedStatus;

        return matchesQuery && matchesStatus;
    });

    return (
        <div>
            <PageHeader
                eyebrow="USER MANAGEMENT"
                title="회원 관리"
                description="전체 회원을 조회하고 검색, 계정 상태(활성/정지), 관리자 권한 부여 및 상세 정보를 관리합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        회원 데이터 CSV 다운로드
                    </button>
                }
            />

            {/* 검색 및 필터 헤더 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="아이디, 닉네임, 이메일, 전화번호 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Filter size={15} className="text-slate-400" />
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none"
                        >
                            <option value="전체">전체 상태</option>
                            <option value="활성">활성</option>
                            <option value="일시 정지">일시 정지</option>
                            <option value="영구 정지">영구 정지</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* 회원 목록 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">회원 ID / 닉네임</th>
                        <th className="p-4">이메일 / 연락처</th>
                        <th className="p-4">소속 크루</th>
                        <th className="p-4">역할</th>
                        <th className="p-4">계정 상태</th>
                        <th className="p-4">가입일</th>
                        <th className="p-4 text-right">상세보기</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredUsers.map((user) => (
                        <tr
                            key={user.id}
                            className="hover:bg-slate-50/80 transition cursor-pointer"
                            onClick={() => setSelectedUser(user)}
                        >
                            <td className="p-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2.5">
                                    <div className="grid size-8 place-items-center rounded-lg bg-slate-800 text-xs font-bold text-white">
                                        {user.nickname[0]}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-900">{user.nickname}</p>
                                        <p className="text-[10px] text-slate-400 font-normal">{user.id}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4">
                                <p className="font-medium text-slate-800">{user.email}</p>
                                <p className="text-[10px] text-slate-400">{user.phone}</p>
                            </td>
                            <td className="p-4 font-medium text-slate-600">{user.crewName}</td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          user.role === "슈퍼관리자"
                              ? "bg-purple-50 text-purple-700 border border-purple-100"
                              : "bg-slate-100 text-slate-700"
                      }`}
                  >
                    {user.role === "슈퍼관리자" && <Shield size={12} />}
                      {user.role}
                  </span>
                            </td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          user.status === "활성"
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : user.status === "일시 정지"
                                  ? "bg-amber-50 text-amber-600 border border-amber-100"
                                  : "bg-rose-50 text-rose-600 border border-rose-100"
                      }`}
                  >
                    {user.status}
                  </span>
                            </td>
                            <td className="p-4 text-slate-400 font-medium">{user.createdAt}</td>
                            <td className="p-4 text-right">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedUser(user);
                                    }}
                                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* 회원 상세 슬라이드 드로어 (Drawer Modal) */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white p-6 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
                        <div>
                            {/* 드로어 헤더 */}
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                                <h3 className="text-lg font-bold text-slate-900">회원 상세 정보</h3>
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* 프로필 정보 */}
                            <div className="flex items-center gap-3.5 mb-6">
                                <div className="grid size-12 place-items-center rounded-2xl bg-rose-600 font-bold text-white text-lg shadow-md shadow-rose-600/20">
                                    {selectedUser.nickname[0]}
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-slate-900">{selectedUser.nickname}</h4>
                                    <p className="text-xs text-slate-400">{selectedUser.id} • {selectedUser.email}</p>
                                </div>
                            </div>

                            {/* 상세 스펙 메트릭 */}
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                                    <p className="text-[11px] font-semibold text-slate-400">누적 체크인</p>
                                    <p className="text-lg font-bold text-slate-900 mt-0.5">{selectedUser.checkinCount}회</p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                                    <p className="text-[11px] font-semibold text-slate-400">누적 경고 횟수</p>
                                    <p className="text-lg font-bold text-rose-600 mt-0.5">{selectedUser.warningCount}회</p>
                                </div>
                            </div>

                            {/* 필드 정보 목록 */}
                            <div className="space-y-3 text-xs border-t border-slate-100 pt-4">
                                <div className="flex justify-between py-1">
                                    <span className="text-slate-400">전화번호</span>
                                    <span className="font-medium text-slate-800">{selectedUser.phone}</span>
                                </div>
                                <div className="flex justify-between py-1">
                                    <span className="text-slate-400">소속 크루</span>
                                    <span className="font-medium text-slate-800">{selectedUser.crewName}</span>
                                </div>
                                <div className="flex justify-between py-1">
                                    <span className="text-slate-400">가입 일자</span>
                                    <span className="font-medium text-slate-800">{selectedUser.createdAt}</span>
                                </div>
                            </div>
                        </div>

                        {/* 계정 제재 및 조치 버튼 그룹 */}
                        <div className="space-y-2 pt-6 border-t border-slate-100">
                            <p className="text-xs font-bold text-slate-500 mb-2">계정 상태 변경 조치</p>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => alert("계정이 활성화되었습니다.")}
                                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
                                >
                                    <UserCheck size={15} />
                                    활성으로 변경
                                </button>
                                <button
                                    onClick={() => alert("일시 정지 처리되었습니다.")}
                                    className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-xs font-bold text-amber-700 hover:bg-amber-100 transition"
                                >
                                    <Ban size={15} />
                                    일시 정지
                                </button>
                            </div>
                            <button
                                onClick={() => alert("영구 정지 처리되었습니다.")}
                                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 transition"
                            >
                                <UserX size={15} />
                                영구 정지 및 접근 차단
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}