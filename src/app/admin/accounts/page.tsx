"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Clock,
    History,
    KeyRound,
    Plus,
    ShieldAlert,
    ShieldCheck,
    UserPlus,
    Users,
} from "lucide-react";

// 관리자 계정 샘플
const mockAdmins = [
    {
        id: "ADM-001",
        name: "최고 관리자",
        email: "admin@checkinclub.com",
        role: "슈퍼관리자",
        department: "운영총괄",
        lastLogin: "2026-09-23 13:10",
        status: "활성",
    },
    {
        id: "ADM-002",
        name: "김검수",
        email: "reviewer01@checkinclub.com",
        role: "검토자",
        department: "커뮤니티 검수팀",
        lastLogin: "2026-09-23 11:45",
        status: "활성",
    },
    {
        id: "ADM-003",
        name: "이운영",
        email: "operator01@checkinclub.com",
        role: "운영자",
        department: "CS 및 유저지원",
        lastLogin: "2026-09-22 18:20",
        status: "일시 정지",
    },
];

// 조치 감사 로그 샘플 (1번 요구사항)
const mockAuditLogs = [
    {
        id: "LOG-9921",
        adminName: "최고 관리자",
        action: "회원 영구 정지",
        target: "매크로장인 (USR-003)",
        reason: "비정상 어뷰징 반복 탐지",
        timestamp: "2026-09-23 12:15:30",
        ipAddress: "192.168.1.45",
    },
    {
        id: "LOG-9920",
        adminName: "김검수",
        action: "콘텐츠 숨김 처리",
        target: "피드 #40291",
        reason: "부적절한 광고 이미지 포함",
        timestamp: "2026-09-23 11:50:12",
        ipAddress: "192.168.1.82",
    },
    {
        id: "LOG-9919",
        adminName: "최고 관리자",
        action: "관리자 권한 변경",
        target: "김검수 (ADM-002) -> 검토자 권한 부여",
        reason: "신규 검수 인력 권한 설정",
        timestamp: "2026-09-23 09:30:00",
        ipAddress: "192.168.1.45",
    },
];

export default function AdminAccountsPage() {
    const [activeTab, setActiveTab] = useState<"accounts" | "audit">("accounts");

    return (
        <div>
            <PageHeader
                eyebrow="ADMIN AUTHENTICATION & AUDIT"
                title="관리자 계정 & 권한 관리"
                description="관리자 계정 생성, 역할(슈퍼관리자/운영자/검토자) 제어 및 주요 조치에 대한 감사 로그를 추적합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition">
                        <UserPlus size={15} />
                        신규 관리자 계정 생성
                    </button>
                }
            />

            {/* 탭 네비게이션 */}
            <div className="mb-6 flex border-b border-slate-200">
                <button
                    onClick={() => setActiveTab("accounts")}
                    className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-colors ${
                        activeTab === "accounts"
                            ? "border-rose-600 text-rose-600"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                >
                    <Users size={16} />
                    관리자 계정 목록 ({mockAdmins.length})
                </button>
                <button
                    onClick={() => setActiveTab("audit")}
                    className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-colors ${
                        activeTab === "audit"
                            ? "border-rose-600 text-rose-600"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                >
                    <ShieldAlert size={16} />
                    관리자 조치 감사 로그 (Audit Logs)
                </button>
            </div>

            {/* 탭 1: 관리자 계정 목록 */}
            {activeTab === "accounts" && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                            <th className="p-4">관리자명 / 계정</th>
                            <th className="p-4">부서 / 담당</th>
                            <th className="p-4">역할 (Role)</th>
                            <th className="p-4">최근 접속 시간</th>
                            <th className="p-4">계정 상태</th>
                            <th className="p-4 text-right">설정</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                        {mockAdmins.map((admin) => (
                            <tr key={admin.id} className="hover:bg-slate-50/80 transition">
                                <td className="p-4 font-bold text-slate-900">
                                    <div className="flex items-center gap-2.5">
                                        <div className="grid size-8 place-items-center rounded-lg bg-slate-800 text-xs font-bold text-white">
                                            {admin.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-900">{admin.name}</p>
                                            <p className="text-[10px] text-slate-400 font-normal">{admin.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 font-medium text-slate-600">{admin.department}</td>
                                <td className="p-4">
                    <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            admin.role === "슈퍼관리자"
                                ? "bg-purple-50 text-purple-700 border border-purple-100"
                                : admin.role === "운영자"
                                    ? "bg-blue-50 text-blue-700 border border-blue-100"
                                    : "bg-slate-100 text-slate-700"
                        }`}
                    >
                      <ShieldCheck size={13} />
                        {admin.role}
                    </span>
                                </td>
                                <td className="p-4 text-slate-400 font-medium">{admin.lastLogin}</td>
                                <td className="p-4">
                    <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            admin.status === "활성"
                                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}
                    >
                      {admin.status}
                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <button className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition">
                                        권한 수정
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* 탭 2: 조치 감사 로그 */}
            {activeTab === "audit" && (
                <div className="space-y-3">
                    {mockAuditLogs.map((log) => (
                        <div
                            key={log.id}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                            <div className="flex items-center gap-3">
                                <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-slate-600 font-bold text-xs">
                                    LOG
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-slate-900 text-xs">{log.adminName}</span>
                                        <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-100">
                      {log.action}
                    </span>
                                    </div>
                                    <p className="mt-1 text-xs text-slate-600 font-medium">
                                        대상: <b className="text-slate-800">{log.target}</b> (사유: {log.reason})
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-right text-xs text-slate-400">
                                <div>
                                    <p className="font-medium text-slate-600">{log.timestamp}</p>
                                    <p className="text-[10px] font-mono text-slate-400">IP: {log.ipAddress}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}