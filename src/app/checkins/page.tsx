"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle, RefreshCw, Search, Trash2 } from "lucide-react";
import { AdminShell, PageHeader } from "@/components/admin-shell";
import { ConfirmDialog } from "@/components/confirm-dialog";

// 백엔드 CheckInFeedResponse DTO 인터페이스
interface CheckInFeedItem {
    id: number;
    userId: number;
    nickname: string;
    userProfileImage?: string;
    goalTitle: string;
    taskTitle: string;
    content: string;
    imageUrl?: string;
    aiFeedback?: string;
    likeCount: number;
    commentCount: number;
    createdAt: string;
}

export default function CheckinsPage() {
    const [feedList, setFeedList] = useState<CheckInFeedItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [updatedAt, setUpdatedAt] = useState("방금 전");
    const [searchQuery, setSearchQuery] = useState("");
    const [hideTarget, setHideTarget] = useState<CheckInFeedItem | null>(null);
    const [hidden, setHidden] = useState<number[]>([]);

    // 백엔드 체크인 피드 API 호출
    const fetchCheckInFeed = useCallback(() => {
        fetch("/api/admin/checkins")
            .then((res) => {
                if (!res.ok) throw new Error("체크인 피드를 불러오는 데 실패했습니다.");
                return res.json();
            })
            .then((resData) => {
                const items = resData.data || resData;
                setFeedList(Array.isArray(items) ? items : []);
                setLoading(false);
                setUpdatedAt(new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }));
            })
            .catch((err) => {
                console.error("CheckIn Feed Fetch 에러:", err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        fetchCheckInFeed();
    }, [fetchCheckInFeed]);

    const handleRefresh = () => {
        setLoading(true);
        fetchCheckInFeed();
    };

    // 검색어 필터링 및 숨김 목록 제외
    const filteredFeed = feedList
        .filter((item) => !hidden.includes(item.id))
        .filter((item) => {
            const q = searchQuery.toLowerCase();
            return (
                (item.nickname && item.nickname.toLowerCase().includes(q)) ||
                (item.content && item.content.toLowerCase().includes(q)) ||
                (item.goalTitle && item.goalTitle.toLowerCase().includes(q))
            );
        });

    return (
        <AdminShell>
            <section className="p-5 sm:p-8">
                <PageHeader
                    eyebrow="오늘 등록된 인증 · 실시간 데이터"
                    title="체크인 피드 모더레이션"
                    description="사용자가 등록한 체크인 피드를 모니터링하고 관리할 수 있습니다."
                    action={
                        <button
                            onClick={handleRefresh}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:bg-slate-50"
                        >
                            <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> 새로고침{" "}
                            <span className="text-slate-400">{updatedAt}</span>
                        </button>
                    }
                />

                {/* 검색창 */}
                <label className="mb-5 flex max-w-md items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <Search size={17} className="text-slate-400" />
                    <input
                        placeholder="닉네임, 목표 또는 메모 검색"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full text-sm outline-none"
                    />
                </label>

                {/* 피드 목록 영역 */}
                {loading ? (
                    <div className="p-12 text-center text-sm text-slate-500">
                        체크인 피드 데이터를 불러오는 중입니다...
                    </div>
                ) : filteredFeed.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
                        {searchQuery ? "검색 결과와 일치하는 체크인이 없습니다." : "등록된 체크인 피드가 없습니다."}
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {filteredFeed.map((item) => (
                            <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                {/* 인증샷 이미지 영역 */}
                                {item.imageUrl ? (
                                    <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                                        <img
                                            src={item.imageUrl}
                                            alt="체크인 인증샷"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-blue-100 via-slate-100 to-violet-100 text-sm text-slate-500">
                                        인증 이미지 없음
                                    </div>
                                )}

                                <div className="p-4">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <b>{item.nickname || `유저 #${item.userId}`}</b>
                                            <p className="mt-1 text-xs text-slate-500">
                                                {item.goalTitle || "목표"} ·{" "}
                                                {item.createdAt ? new Date(item.createdAt).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }) : "시간 미정"}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setHideTarget(item)}
                                            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                                            aria-label={`${item.nickname || "유저"} 체크인 숨김`}
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>

                                    <p className="mt-4 min-h-10 text-sm leading-6 text-slate-700">
                                        {item.content || "작성된 메모가 없습니다."}
                                    </p>

                                    <div className="mt-4 flex gap-4 text-xs text-slate-500">
                                        <span>반응 {item.likeCount || 0}</span>
                                        <span className="inline-flex items-center gap-1">
                      <MessageCircle size={13} />
                      댓글 {item.commentCount || 0}
                    </span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* 숨김 처리 확인 모달 */}
                {hideTarget && (
                    <ConfirmDialog
                        title="체크인을 숨길까요?"
                        description={`${hideTarget.nickname || "해당 유저"} 님의 체크인은 피드에서 숨김 처리됩니다.`}
                        confirmLabel="숨김 처리"
                        onClose={() => setHideTarget(null)}
                        onConfirm={() => {
                            setHidden([...hidden, hideTarget.id]);
                            setHideTarget(null);
                        }}
                    />
                )}
            </section>
        </AdminShell>
    );
}