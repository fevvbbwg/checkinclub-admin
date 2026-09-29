"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    BellRing,
    Calendar,
    CheckCircle2,
    Clock,
    Filter,
    Megaphone,
    Plus,
    Send,
    Users,
} from "lucide-react";

// 푸시 알림 히스토리 샘플 데이터
const mockPushLogs = [
    {
        id: "PUSH-101",
        title: "[체크인 독려] 오늘 레이스 완주까지 1번 남았어요!",
        targetGroup: "레이스 미완주 유저 (1,240명)",
        sentAt: "2026-09-23 18:00",
        status: "발송 완료",
        openRate: "34.2%",
        sentCount: 1240,
        adminName: "김검수",
    },
    {
        id: "PUSH-102",
        title: "[긴급] 점검 예정 안내 (24일 02:00~04:00)",
        targetGroup: "전체 회원 (14,200명)",
        sentAt: "2026-09-22 10:00",
        status: "발송 완료",
        openRate: "68.5%",
        sentCount: 14200,
        adminName: "최고 관리자",
    },
    {
        id: "PUSH-103",
        title: "주말 러닝 챌린지 오픈! 지금 참여하세요.",
        targetGroup: "운동/러닝 크루원 (380명)",
        sentAt: "2026-09-24 09:00 (예약)",
        status: "예약 대기",
        openRate: "-",
        sentCount: 380,
        adminName: "이운영",
    },
];

export default function PushNotificationPage() {
    const [pushTitle, setPushTitle] = useState("");
    const [pushBody, setPushBody] = useState("");
    const [target, setTarget] = useState("all");
    const [logs, setLogs] = useState(mockPushLogs);

    const handleSendPush = (e: React.FormEvent) => {
        e.preventDefault();
        if (!pushTitle.trim() || !pushBody.trim()) {
            alert("푸시 알림 제목과 내용을 모두 입력해 주세요.");
            return;
        }

        const newLog = {
            id: `PUSH-${Date.now().toString().slice(-3)}`,
            title: pushTitle,
            targetGroup:
                target === "all"
                    ? "전체 회원 (14,200명)"
                    : target === "active"
                        ? "최근 3일 활성 회원 (3,820명)"
                        : "크루 리더 (84명)",
            sentAt: "2026-09-23 방금 전",
            status: "발송 완료",
            openRate: "0.0%",
            sentCount: target === "all" ? 14200 : target === "active" ? 3820 : 84,
            adminName: "최고 관리자",
        };

        setLogs([newLog, ...logs]);
        setPushTitle("");
        setPushBody("");
        alert("푸시 알림이 성공적으로 전송되었습니다.");
    };

    return (
        <div>
            <PageHeader
                eyebrow="ANNOUNCEMENT & PUSH NOTIFICATION"
                title="푸시 알림 발송 & 히스토리"
                description="전체 또는 특정 조건(크루원, 미완주자, 활성 유저 등) 대상 앱 푸시 메시지를 즉시 발송하거나 예약합니다."
            />

            <div className="grid gap-6 lg:grid-cols-3 mb-8">
                {/* 푸시 발송 폼 */}
                <div className="lg:col-span-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                        <BellRing size={18} className="text-rose-600" />
                        <h3 className="text-sm font-bold text-slate-900">새 푸시 알림 작성</h3>
                    </div>

                    <form onSubmit={handleSendPush} className="space-y-4 text-xs">
                        <div>
                            <label className="block font-bold text-slate-700 mb-1.5">
                                발송 타깃 그룹
                            </label>
                            <select
                                value={target}
                                onChange={(e) => setTarget(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 outline-none font-medium text-slate-800"
                            >
                                <option value="all">전체 회원 (14,200명)</option>
                                <option value="active">최근 3일 활성 회원 (3,820명)</option>
                                <option value="crew_leaders">크루 리더 모음 (84명)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1.5">
                                푸시 제목
                            </label>
                            <input
                                type="text"
                                placeholder="예: [체크인 독려] 오늘 목표 달성하셨나요?"
                                value={pushTitle}
                                onChange={(e) => setPushTitle(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 p-2.5 outline-none text-xs"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1.5">
                                푸시 메시지 본문
                            </label>
                            <textarea
                                rows={4}
                                placeholder="알림 수신 시 화면에 출력될 짧고 명확한 내용을 입력하세요..."
                                value={pushBody}
                                onChange={(e) => setPushBody(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 p-2.5 outline-none text-xs resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 rounded-xl bg-rose-600 py-3 font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition"
                        >
                            <Send size={15} />
                            즉시 푸시 발송하기
                        </button>
                    </form>
                </div>

                {/* 발송 이력 테이블 */}
                <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                        <h3 className="text-sm font-bold text-slate-900">최근 푸시 발송 이력</h3>
                        <span className="text-xs font-semibold text-slate-400">
              총 {logs.length}건
            </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                            <tr>
                                <th className="p-3">푸시 제목 / 타깃</th>
                                <th className="p-3">발송 수</th>
                                <th className="p-3">오픈율</th>
                                <th className="p-3">발송 일시</th>
                                <th className="p-3 text-right">상태</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                            {logs.map((log) => (
                                <tr key={log.id} className="hover:bg-slate-50/80 transition">
                                    <td className="p-3">
                                        <p className="font-bold text-slate-900">{log.title}</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">
                                            타깃: {log.targetGroup}
                                        </p>
                                    </td>
                                    <td className="p-3 font-bold text-slate-800">
                                        {log.sentCount.toLocaleString()}건
                                    </td>
                                    <td className="p-3 font-bold text-blue-600">
                                        {log.openRate}
                                    </td>
                                    <td className="p-3 text-slate-400 font-medium">
                                        {log.sentAt}
                                    </td>
                                    <td className="p-3 text-right">
                      <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              log.status === "발송 완료"
                                  ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                  : "bg-amber-50 text-amber-600 border border-amber-100"
                          }`}
                      >
                        {log.status}
                      </span>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}