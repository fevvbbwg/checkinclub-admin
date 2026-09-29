"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    BellRing,
    Calendar,
    CheckCircle2,
    Filter,
    Megaphone,
    Pin,
    Plus,
    Send,
    Users,
} from "lucide-react";

// 공지사항 및 푸시 알림 샘플 데이터
const mockNotices = [
    {
        id: "NTC-201",
        title: "[긴급] 서버 정기 점검 및 서비스 일시 중단 안내",
        target: "전체 회원",
        isPinned: true,
        status: "게시 중",
        pushSent: true,
        readCount: 4210,
        createdAt: "2026-09-20",
    },
    {
        id: "NTC-202",
        title: "가을맞이 크루 체크인 레이스 이벤트 안내",
        target: "크루 참여 회원",
        isPinned: false,
        status: "게시 중",
        pushSent: true,
        readCount: 1850,
        createdAt: "2026-09-15",
    },
    {
        id: "NTC-203",
        title: "신규 업데이트 v2.4.0 주요 변경사항 안내",
        target: "전체 회원",
        isPinned: false,
        status: "예약 대기",
        pushSent: false,
        readCount: 0,
        createdAt: "2026-09-24 (예약)",
    },
];

export default function NoticesPage() {
    const [notices, setNotices] = useState(mockNotices);
    const [activeTab, setActiveTab] = useState<"notice" | "push">("notice");

    return (
        <div>
            <PageHeader
                eyebrow="ANNOUNCEMENT & PUSH NOTIFICATION"
                title="공지 & 푸시 알림 운영"
                description="전체 및 특정 유저/크루 대상 공지사항을 작성하고 타겟 푸시 알림을 예약 및 발송합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition">
                        <Plus size={15} />
                        새 공지 / 푸시 작성
                    </button>
                }
            />

            {/* 탭 구분 */}
            <div className="mb-6 flex border-b border-slate-200">
                <button
                    onClick={() => setActiveTab("notice")}
                    className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-colors ${
                        activeTab === "notice"
                            ? "border-rose-600 text-rose-600"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                >
                    <Megaphone size={16} />
                    공지사항 목록
                </button>
                <button
                    onClick={() => setActiveTab("push")}
                    className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-colors ${
                        activeTab === "push"
                            ? "border-rose-600 text-rose-600"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                >
                    <BellRing size={16} />
                    푸시 알림 발송 히스토리
                </button>
            </div>

            {/* 공지사항 목록 탭 */}
            {activeTab === "notice" && (
                <div className="space-y-3">
                    {notices.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-slate-300 transition"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`grid size-10 place-items-center rounded-xl ${
                                        item.isPinned
                                            ? "bg-rose-50 text-rose-600 border border-rose-100"
                                            : "bg-slate-100 text-slate-600"
                                    }`}
                                >
                                    {item.isPinned ? <Pin size={18} /> : <Megaphone size={18} />}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-slate-900">{item.title}</span>
                                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {item.target}
                    </span>
                                    </div>
                                    <p className="mt-1 text-xs text-slate-400">
                                        등록일: {item.createdAt} • 조회수: <b className="text-slate-700">{item.readCount}회</b>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs">
                <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                        item.status === "게시 중"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                    }`}
                >
                  {item.status}
                </span>
                                <button className="rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-slate-600 hover:bg-slate-50 transition">
                                    수정
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* 푸시 알림 발송 탭 */}
            {activeTab === "push" && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-900 mb-4">실시간 / 예약 푸시 알림 폼</h3>
                    <div className="space-y-4 text-xs">
                        <div>
                            <label className="block font-bold text-slate-700 mb-1">발송 대상</label>
                            <select className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none">
                                <option>전체 유저 대상</option>
                                <option>특정 크루 참여자</option>
                                <option>3일 이상 체크인 미실행 유저</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">알림 제목</label>
                            <input
                                type="text"
                                placeholder="푸시 알림 제목을 입력하세요..."
                                className="w-full rounded-xl border border-slate-200 p-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">알림 내용</label>
                            <textarea
                                rows={3}
                                placeholder="푸시 알림 메세지 본문을 작성하세요..."
                                className="w-full rounded-xl border border-slate-200 p-3 outline-none resize-none"
                            />
                        </div>

                        <button
                            onClick={() => alert("푸시 알림이 발송 예약되었습니다.")}
                            className="flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition"
                        >
                            <Send size={15} />
                            푸시 알림 전송하기
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}