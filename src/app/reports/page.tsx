"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertTriangle,
    CheckCircle2,
    Eye,
    Filter,
    MessageSquare,
    Search,
    ShieldAlert,
    Trash2,
    UserX,
} from "lucide-react";

// 신고 샘플 데이터
const mockReports = [
    {
        id: "REP-1042",
        targetType: "체크인 피드",
        targetSummary: "체크인 인증 사진에 부적절한 광고성 이미지 및 링크 포함",
        reporter: "모범생유저",
        reportedUser: "스팸계정99",
        reason: "부적절한 광고/스팸",
        accumulatedCount: 4,
        status: "대기",
        createdAt: "2026-09-23 12:40",
    },
    {
        id: "REP-1041",
        targetType: "댓글",
        targetSummary: "타 유저에 대한 비방 및 욕설 댓글 작성",
        reporter: "러닝러버",
        reportedUser: "악플러007",
        reason: "욕설 및 비방",
        accumulatedCount: 2,
        status: "검토 중",
        createdAt: "2026-09-23 11:15",
    },
    {
        id: "REP-1040",
        targetType: "크루",
        targetSummary: "유령 크루 생성 후 비정상적인 포인트 수급 시도",
        reporter: "클린어드민",
        reportedUser: "매크로장인",
        reason: "비정상 어뷰징",
        accumulatedCount: 7,
        status: "대기",
        createdAt: "2026-09-23 09:30",
    },
];

export default function ReportsPage() {
    const [reports, setReports] = useState(mockReports);
    const [selectedStatus, setSelectedStatus] = useState("전체");

    return (
        <div>
            <PageHeader
                eyebrow="MODERATION & SAFETY"
                title="신고 & 콘텐츠 검수"
                description="접수된 유저 신고 내역을 확인하고 콘텐츠 숨김, 삭제 및 계정 제재를 조치합니다."
                action={
                    <div className="flex items-center gap-2">
            <span className="rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 border border-rose-100">
              신고 대기 {reports.filter((r) => r.status === "대기").length}건
            </span>
                    </div>
                }
            />

            {/* 검색 및 필터 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="신고 대상, 신고자, 피신고자 검색..."
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Filter size={15} className="text-slate-400" />
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none"
                    >
                        <option value="전체">전체 상태</option>
                        <option value="대기">대기</option>
                        <option value="검토 중">검토 중</option>
                        <option value="처리 완료">처리 완료</option>
                    </select>
                </div>
            </div>

            {/* 신고 목록 카드 리스트 */}
            <div className="space-y-4">
                {reports.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 transition"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                  {item.id}
                </span>
                                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                  {item.targetType}
                </span>
                                <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-600 border border-rose-100">
                  {item.reason}
                </span>
                            </div>

                            <div className="flex items-center gap-3 text-xs text-slate-400">
                                <span>누적 신고 <b>{item.accumulatedCount}회</b></span>
                                <span>•</span>
                                <span>{item.createdAt}</span>
                            </div>
                        </div>

                        {/* 신고 내용 */}
                        <div className="mt-3.5 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-800 font-medium border border-slate-100">
                            "{item.targetSummary}"
                        </div>

                        {/* 당사자 정보 및 조치 버튼 */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
                            <div className="flex items-center gap-4 text-slate-500">
                                <div>
                                    신고자: <b className="text-slate-800">{item.reporter}</b>
                                </div>
                                <div>
                                    피신고자: <b className="text-rose-600">{item.reportedUser}</b>
                                </div>
                            </div>

                            {/* 관리자 액션 버튼 세트 */}
                            <div className="flex items-center gap-2">
                                <button
                                    className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-bold text-slate-600 hover:bg-slate-50 transition"
                                    title="상세 보기"
                                >
                                    <Eye size={14} />
                                    상세
                                </button>
                                <button
                                    className="flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 font-bold text-slate-600 hover:bg-slate-200 transition"
                                    title="신고 기각"
                                >
                                    <CheckCircle2 size={14} />
                                    기각
                                </button>
                                <button
                                    className="flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 font-bold text-white shadow-sm hover:bg-rose-700 transition"
                                    title="콘텐츠 숨김/제재"
                                >
                                    <Trash2 size={14} />
                                    숨김 처리
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}