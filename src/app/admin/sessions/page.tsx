"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Clock,
    Globe,
    KeyRound,
    LogOut,
    Monitor,
    Search,
    ShieldCheck,
    UserX,
} from "lucide-react";

// 로그인 이력 & 세션 샘플 데이터
const mockSessions = [
    {
        id: "SES-901",
        adminName: "최고 관리자",
        email: "admin@checkinclub.com",
        ipAddress: "192.168.1.45",
        device: "Windows / Chrome",
        loginTime: "2026-09-23 13:10:22",
        status: "현재 접속 중 (활성 세션)",
        isCurrent: true,
    },
    {
        id: "SES-902",
        adminName: "김검수",
        email: "reviewer01@checkinclub.com",
        ipAddress: "192.168.1.82",
        device: "macOS / Safari",
        loginTime: "2026-09-23 11:45:05",
        status: "현재 접속 중 (활성 세션)",
        isCurrent: false,
    },
    {
        id: "SES-903",
        adminName: "이운영",
        email: "operator01@checkinclub.com",
        ipAddress: "211.104.12.9",
        device: "Windows / Edge",
        loginTime: "2026-09-22 18:20:11",
        status: "만료됨 (로그아웃)",
        isCurrent: false,
    },
];

export default function AdminSessionsPage() {
    const [sessions, setSessions] = useState(mockSessions);

    const handleRevokeSession = (id: string) => {
        if (confirm("해당 세션을 강제 종료하시겠습니까?")) {
            setSessions(
                sessions.map((s) =>
                    s.id === id ? { ...s, status: "강제 종료됨" } : s
                )
            );
        }
    };

    return (
        <div>
            <PageHeader
                eyebrow="ADMIN AUTHENTICATION & AUDIT"
                title="로그인 이력 & 세션 관리"
                description="현재 관리자 콘솔에 접속 중인 활성 세션 목록을 모니터링하고 의심스러운 접속을 강제 종료합니다."
            />

            {/* 세션 메트릭 요약 */}
            <div className="grid gap-4 sm:grid-cols-3 mb-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">현재 활성 세션</span>
                        <Monitor size={16} className="text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">2개</p>
                    <p className="text-[11px] text-emerald-600 mt-1">동시 접속 관리자 수</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">오늘 로그인 건수</span>
                        <Clock size={16} className="text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">14건</p>
                    <p className="text-[11px] text-slate-400 mt-1">정상 인증 완료</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold">이상 접속 시도</span>
                        <ShieldCheck size={16} className="text-rose-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">0건</p>
                    <p className="text-[11px] text-slate-400 mt-1">차단된 IP 탐지 없음</p>
                </div>
            </div>

            {/* 접속 세션 테이블 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        <th className="p-4">접속 관리자</th>
                        <th className="p-4">IP 주소 / 디바이스</th>
                        <th className="p-4">최초 로그인 시간</th>
                        <th className="p-4">세션 상태</th>
                        <th className="p-4 text-right">조치</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                    {sessions.map((session) => (
                        <tr key={session.id} className="hover:bg-slate-50/80 transition">
                            <td className="p-4 font-bold text-slate-900">
                                <div className="flex items-center gap-2.5">
                                    <div className="grid size-8 place-items-center rounded-lg bg-slate-800 text-xs font-bold text-white">
                                        {session.adminName[0]}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900">
                          {session.adminName}
                        </span>
                                            {session.isCurrent && (
                                                <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[9px] font-bold text-rose-600 border border-rose-100">
                            내 세션
                          </span>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-slate-400 font-normal">
                                            {session.email}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 font-medium text-slate-700">
                                <p className="font-mono text-slate-800">{session.ipAddress}</p>
                                <p className="text-[10px] text-slate-400">{session.device}</p>
                            </td>
                            <td className="p-4 text-slate-400 font-medium">
                                {session.loginTime}
                            </td>
                            <td className="p-4">
                  <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          session.status.includes("현재 접속 중")
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-slate-100 text-slate-500"
                      }`}
                  >
                    {session.status}
                  </span>
                            </td>
                            <td className="p-4 text-right">
                                {session.status.includes("현재 접속 중") && !session.isCurrent ? (
                                    <button
                                        onClick={() => handleRevokeSession(session.id)}
                                        className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-100 transition"
                                    >
                                        세션 강제 종료
                                    </button>
                                ) : (
                                    <span className="text-[11px] text-slate-400 font-medium">-</span>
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