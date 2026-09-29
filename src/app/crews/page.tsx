"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    AlertCircle,
    Crown,
    Download,
    Filter,
    FolderKanban,
    MoreVertical,
    Plus,
    Search,
    ShieldAlert,
    UserMinus,
    Users,
    X,
} from "lucide-react";

// 크루 샘플 데이터 (6번 요구사항 반영)
const mockCrews = [
    {
        id: "CRW-101",
        name: "새벽 러닝 크루",
        topic: "운동/러닝",
        leader: "러닝마스터 (USR-001)",
        memberCount: 24,
        maxMembers: 30,
        status: "공개/모집중",
        checkinRate: "92%",
        createdAt: "2026-02-10",
        isAbnormal: false,
    },
    {
        id: "CRW-102",
        name: "어뷰징 포인트 크루",
        topic: "기타",
        leader: "매크로장인 (USR-003)",
        memberCount: 8,
        maxMembers: 10,
        status: "검토필요",
        checkinRate: "12%",
        createdAt: "2026-05-18",
        isAbnormal: true,
    },
    {
        id: "CRW-103",
        name: "매일 1시간 코딩 스터디",
        topic: "자기계발",
        leader: "코딩초보",
        memberCount: 15,
        maxMembers: 15,
        status: "공개/모집완료",
        checkinRate: "88%",
        createdAt: "2026-03-01",
        isAbnormal: false,
    },
    {
        id: "CRW-104",
        name: "유휴 정적 크루",
        topic: "습관 형성",
        leader: "잠자는사자",
        memberCount: 3,
        maxMembers: 10,
        status: "비활동/유휴",
        checkinRate: "0%",
        createdAt: "2026-01-05",
        isAbnormal: false,
    },
];

export default function CrewsPage() {
    const [crews, setCrews] = useState(mockCrews);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCrew, setSelectedCrew] = useState<typeof mockCrews[0] | null>(null);

    // 검색 필터링
    const filteredCrews = crews.filter(
        (c) =>
            c.name.includes(searchQuery) ||
            c.leader.includes(searchQuery) ||
            c.topic.includes(searchQuery)
    );

    return (
        <div>
            <PageHeader
                eyebrow="CREW MANAGEMENT"
                title="크루 관리"
                description="전체 크루 목록, 활동량 및 리더 정보를 조회하고 비정상/유휴 크루 조치 및 강제 종료를 처리합니다."
                action={
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                        <Download size={15} />
                        크루 데이터 CSV 내보내기
                    </button>
                }
            />

            {/* 검색 및 필터 바 */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="크루명, 주제, 리더 닉네임 검색..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Filter size={15} className="text-slate-400" />
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none">
                        <option value="전체">전체 상태</option>
                        <option value="모집중">공개/모집중</option>
                        <option value="검토필요">비정상/검토필요</option>
                        <option value="유휴">비활동/유휴</option>
                    </select>
                </div>
            </div>

            {/* 크루 목록 카드 격자 (Grid) */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
                {filteredCrews.map((crew) => (
                    <div
                        key={crew.id}
                        className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md cursor-pointer ${
                            crew.isAbnormal
                                ? "border-rose-200 bg-rose-50/20"
                                : "border-slate-200"
                        }`}
                        onClick={() => setSelectedCrew(crew)}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    {crew.topic}
                  </span>
                                    {crew.isAbnormal && (
                                        <span className="flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                      <AlertCircle size={12} />
                      비정상 어뷰징 탐지
                    </span>
                                    )}
                                </div>
                                <h3 className="mt-2 text-base font-bold text-slate-900">{crew.name}</h3>
                                <p className="text-xs text-slate-400 mt-0.5">{crew.id}</p>
                            </div>

                            <span
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                                    crew.status === "공개/모집중"
                                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                        : crew.status === "검토필요"
                                            ? "bg-rose-50 text-rose-600 border border-rose-100"
                                            : "bg-slate-100 text-slate-600"
                                }`}
                            >
                {crew.status}
              </span>
                        </div>

                        {/* 크루 스펙 지표 */}
                        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs">
                            <div>
                                <p className="text-[10px] font-semibold text-slate-400">리더</p>
                                <p className="mt-0.5 truncate font-bold text-slate-800">{crew.leader.split(" ")[0]}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-semibold text-slate-400">참여 인원</p>
                                <p className="mt-0.5 font-bold text-slate-800">
                                    {crew.memberCount} / {crew.maxMembers}명
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-semibold text-slate-400">체크인 달성률</p>
                                <p className="mt-0.5 font-bold text-blue-600">{crew.checkinRate}</p>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-400">
                            <span>생성일: {crew.createdAt}</span>
                            <span className="font-bold text-rose-600 hover:underline">상세 관리 →</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* 크루 상세 관리 모달 (Drawer) */}
            {selectedCrew && (
                <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white p-6 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
                        <div>
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                                <h3 className="text-lg font-bold text-slate-900">크루 상세 관리</h3>
                                <button
                                    onClick={() => setSelectedCrew(null)}
                                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="mb-6">
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
                  {selectedCrew.topic}
                </span>
                                <h4 className="mt-2 text-xl font-bold text-slate-900">{selectedCrew.name}</h4>
                                <p className="text-xs text-slate-400 mt-1">{selectedCrew.id} • 리더: {selectedCrew.leader}</p>
                            </div>

                            <div className="space-y-3 text-xs border-t border-slate-100 pt-4">
                                <div className="flex justify-between py-1">
                                    <span className="text-slate-400">참여 인원 수</span>
                                    <span className="font-bold text-slate-800">{selectedCrew.memberCount} / {selectedCrew.maxMembers}명</span>
                                </div>
                                <div className="flex justify-between py-1">
                                    <span className="text-slate-400">체크인 평균 달성률</span>
                                    <span className="font-bold text-blue-600">{selectedCrew.checkinRate}</span>
                                </div>
                                <div className="flex justify-between py-1">
                                    <span className="text-slate-400">생성 일자</span>
                                    <span className="font-medium text-slate-800">{selectedCrew.createdAt}</span>
                                </div>
                            </div>
                        </div>

                        {/* 크루 조치 버튼 그룹 */}
                        <div className="space-y-2 pt-6 border-t border-slate-100">
                            <p className="text-xs font-bold text-slate-500 mb-2">운영 조치</p>
                            <button
                                onClick={() => alert("리더 변경 요청 모달이 열립니다.")}
                                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                            >
                                <Crown size={15} className="text-amber-500" />
                                크루 리더 강제 변경
                            </button>
                            <button
                                onClick={() => alert("크루가 공개 중지 처리되었습니다.")}
                                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-xs font-bold text-amber-700 hover:bg-amber-100 transition"
                            >
                                <AlertCircle size={15} />
                                크루 노출 비공개 처리
                            </button>
                            <button
                                onClick={() => alert("크루가 강제 종료 및 삭제되었습니다.")}
                                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 transition"
                            >
                                <UserMinus size={15} />
                                크루 강제 해산 및 삭제
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}