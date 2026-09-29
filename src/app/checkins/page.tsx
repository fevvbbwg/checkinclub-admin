"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertTriangle,
    CheckCircle2,
    Eye,
    EyeOff,
    Filter,
    Heart,
    MessageSquare,
    Search,
    ShieldAlert,
    Trash2,
} from "lucide-react";

// 체크인 피드 샘플 데이터 (5번 요구사항)
const mockCheckins = [
    {
        id: "CHK-40291",
        author: "러닝마스터",
        authorId: "USR-001",
        crewName: "새벽 러닝 크루",
        content: "오늘 아침 5km 완전 완주 성공했습니다! 다들 화이팅!",
        likeCount: 24,
        commentCount: 5,
        status: "공개",
        createdAt: "2026-09-23 07:30",
        isFlagged: false,
        imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500&auto=format&fit=crop&q=60",
    },
    {
        id: "CHK-40290",
        author: "악플러007",
        authorId: "USR-002",
        crewName: "-",
        content: "이 도메인 들어오면 무료 쿠폰 줌 (http://spam-link.com)",
        likeCount: 0,
        commentCount: 1,
        status: "자동 숨김 (검수대기)",
        createdAt: "2026-09-23 02:15",
        isFlagged: true,
        flagReason: "금칙어/스팸 링크 자동 필터링 탐지",
        imageUrl: null,
    },
    {
        id: "CHK-40289",
        author: "코딩초보",
        authorId: "USR-005",
        crewName: "매일 1시간 코딩 스터디",
        content: "Next.js App Router 구조 다 잡았다! 뿌듯하네요.",
        likeCount: 12,
        commentCount: 2,
        status: "공개",
        createdAt: "2026-09-22 23:10",
        isFlagged: false,
        imageUrl: null,
    },
];

export default function CheckinsPage() {
    const [items, setItems] = useState(mockCheckins);
    const [searchQuery, setSearchQuery] = useState("");

    const handleToggleHide = (id: string) => {
        setItems(
            items.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        status: item.status === "공개" ? "숨김" : "공개",
                    }
                    : item
            )
        );
    };

    const handleDelete = (id: string) => {
        if (confirm("해당 체크인 피드를 완전 삭제하시겠습니까?")) {
            setItems(items.filter((item) => item.id !== id));
        }
    };

    const filteredItems = items.filter(
        (item) =>
            item.author.includes(searchQuery) ||
            item.content.includes(searchQuery) ||
            item.crewName.includes(searchQuery) ||
            item.id.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="CONTENT MODERATION"
                title="체크인 피드 모더레이션"
                description="서비스 전체 체크인 피드를 실시간 모니터링하고, 부적절한 키워드/이미지 검수 및 콘텐츠 숨김/삭제를 처리합니다."
            />

            {/* 검색 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="작성자, 크루명, 피드 내용, 피드 ID 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* 피드 피드 카드 그리드 */}
            <div className="space-y-4">
                {filteredItems.map((item) => (
                    <div
                        key={item.id}
                        className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                            item.isFlagged
                                ? "border-rose-200 bg-rose-50/20"
                                : "border-slate-200"
                        }`}
                    >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="flex items-start gap-3.5">
                                <div className="grid size-10 place-items-center rounded-xl bg-slate-800 text-xs font-bold text-white">
                                    {item.author[0]}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">
                      {item.author}
                    </span>
                                        <span className="text-xs text-slate-400">({item.authorId})</span>
                                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      소속: {item.crewName}
                    </span>
                                    </div>
                                    <p className="text-[11px] text-slate-400 mt-0.5">
                                        {item.id} • {item.createdAt}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.status === "공개"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-rose-50 text-rose-600 border border-rose-100"
                    }`}
                >
                  {item.status}
                </span>
                                <button
                                    onClick={() => handleToggleHide(item.id)}
                                    className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                                >
                                    {item.status === "공개" ? (
                                        <>
                                            <EyeOff size={14} className="text-amber-600" />
                                            피드 숨김
                                        </>
                                    ) : (
                                        <>
                                            <Eye size={14} className="text-emerald-600" />
                                            공개 복구
                                        </>
                                    )}
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 transition"
                                >
                                    <Trash2 size={14} />
                                    삭제
                                </button>
                            </div>
                        </div>

                        {/* 검수 경고 메시지 바 */}
                        {item.isFlagged && (
                            <div className="mt-3 flex items-center gap-2 rounded-xl bg-rose-50 p-2.5 text-xs font-bold text-rose-700 border border-rose-100">
                                <AlertTriangle size={15} />
                                <span>검수 탐지사유: {item.flagReason}</span>
                            </div>
                        )}

                        {/* 피드 내용 */}
                        <p className="mt-3 text-xs text-slate-800 leading-relaxed font-medium">
                            {item.content}
                        </p>

                        {/* 첨부 이미지 미표시/미리보기 */}
                        {item.imageUrl && (
                            <div className="mt-3">
                                <img
                                    src={item.imageUrl}
                                    alt="체크인 인증샷"
                                    className="h-32 w-48 rounded-xl object-cover border border-slate-200"
                                />
                            </div>
                        )}

                        {/* 인터랙션 수치 */}
                        <div className="mt-4 flex items-center gap-4 text-xs font-bold text-slate-400 pt-3 border-t border-slate-100">
              <span className="flex items-center gap-1">
                <Heart size={14} className="text-rose-500" /> {item.likeCount}
              </span>
                            <span className="flex items-center gap-1">
                <MessageSquare size={14} className="text-blue-500" /> {item.commentCount}
              </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}