"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Flame,
    Heart,
    MessageSquare,
    Pin,
    Plus,
    Search,
    Star,
    Trash2,
} from "lucide-react";

// 추천/인기 피드 샘플 데이터
const mockFeaturedCheckins = [
    {
        id: "CHK-40291",
        author: "러닝마스터",
        crewName: "새벽 러닝 크루",
        content: "오늘 아침 5km 완전 완주 성공했습니다! 다들 화이팅!",
        likeCount: 142,
        commentCount: 28,
        featuredRank: 1,
        isTopPinned: true,
        featuredAt: "2026-09-23 08:00",
    },
    {
        id: "CHK-40289",
        author: "코딩초보",
        crewName: "매일 1시간 코딩 스터디",
        content: "Next.js App Router 구조 다 잡았다! 뿌듯하네요.",
        likeCount: 89,
        commentCount: 14,
        featuredRank: 2,
        isTopPinned: false,
        featuredAt: "2026-09-22 23:30",
    },
];

export default function FeaturedCheckinsPage() {
    const [items, setItems] = useState(mockFeaturedCheckins);

    const handleRemoveFeatured = (id: string) => {
        if (confirm("추천 콘텐츠 목록에서 제외하시겠습니까?")) {
            setItems(items.filter((item) => item.id !== id));
        }
    };

    return (
        <div>
            <PageHeader
                eyebrow="CONTENT MODERATION & CURATION"
                title="인기 & 추천 콘텐츠 관리"
                description="앱 메인 탭에 상단 노출할 인기 체크인 피드 선정, 고정 순서 변경 및 추천 슬롯을 제어합니다."
                action={
                    <button
                        onClick={() => alert("신규 추천 피드 등록 모달을 엽니다.")}
                        className="flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition"
                    >
                        <Plus size={15} />
                        추천 피드 수동 수동 등록
                    </button>
                }
            />

            {/* 추천 피드 큐 카드 리스트 */}
            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 transition"
                    >
                        <div className="flex items-start gap-3.5">
                            <div className="grid size-10 place-items-center rounded-xl bg-amber-500 font-extrabold text-white text-sm shadow-md shadow-amber-500/20">
                                #{item.featuredRank}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">
                    {item.author}
                  </span>
                                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    크루: {item.crewName}
                  </span>
                                    {item.isTopPinned && (
                                        <span className="flex items-center gap-1 rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-100">
                      <Pin size={11} /> 메인 최상단 고정
                    </span>
                                    )}
                                </div>
                                <p className="mt-1.5 text-xs text-slate-800 font-medium max-w-xl">
                                    {item.content}
                                </p>
                                <div className="mt-2 flex items-center gap-4 text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1">
                    <Heart size={13} className="text-rose-500" /> {item.likeCount}
                  </span>
                                    <span className="flex items-center gap-1">
                    <MessageSquare size={13} className="text-blue-500" /> {item.commentCount}
                  </span>
                                    <span className="text-[11px] font-normal text-slate-400">
                    등록일: {item.featuredAt}
                  </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handleRemoveFeatured(item.id)}
                                className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                            >
                                <Trash2 size={14} className="text-rose-600" />
                                추천 해제
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}