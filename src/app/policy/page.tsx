"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import {
    Ban,
    CheckCircle2,
    Plus,
    Save,
    ShieldAlert,
    Sliders,
    Trash2,
} from "lucide-react";

// 초기 금칙어 목록 샘플
const defaultKeywords = ["비하단어", "욕설키워드", "광고성링크", "어뷰징패턴"];

export default function PolicyPage() {
    const [keywords, setKeywords] = useState<string[]>(defaultKeywords);
    const [newKeyword, setNewKeyword] = useState("");
    const [warningThreshold, setWarningThreshold] = useState("3");
    const [autoHide, setAutoHide] = useState(true);

    const handleAddKeyword = () => {
        if (!newKeyword.trim()) return;
        if (keywords.includes(newKeyword.trim())) return;
        setKeywords([...keywords, newKeyword.trim()]);
        setNewKeyword("");
    };

    const handleRemoveKeyword = (target: string) => {
        setKeywords(keywords.filter((k) => k !== target));
    };

    return (
        <div>
            <PageHeader
                eyebrow="SYSTEM POLICY & RULES"
                title="운영 정책 & 금칙어 설정"
                description="금칙어 자동 숨김 규칙, 경고 누적 기준, 제재 정책 및 서비스 점검 모드를 관리합니다."
                action={
                    <button
                        onClick={() => alert("운영 정책 설정이 변경되었습니다.")}
                        className="flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 transition"
                    >
                        <Save size={15} />
                        설정 저장하기
                    </button>
                }
            />

            <div className="grid gap-6 md:grid-cols-2">
                {/* 금칙어 및 자동 검수 설정 */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                        <Ban size={18} className="text-rose-600" />
                        <h3 className="text-sm font-bold text-slate-900">금칙어 & 자동 숨김 필터</h3>
                    </div>

                    <p className="text-xs text-slate-500">
                        등록된 단어가 포함된 피드나 댓글은 작성 즉시 자동 숨김 처리되며 검수 대기열로 이동합니다.
                    </p>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="새 금칙어 입력..."
                            value={newKeyword}
                            onChange={(e) => setNewKeyword(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleAddKeyword()}
                            className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none placeholder:text-slate-400"
                        />
                        <button
                            onClick={handleAddKeyword}
                            className="flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
                        >
                            <Plus size={14} />
                            추가
                        </button>
                    </div>

                    {/* 금칙어 칩 리스트 */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {keywords.map((kw) => (
                            <span
                                key={kw}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 border border-slate-200"
                            >
                {kw}
                                <button
                                    onClick={() => handleRemoveKeyword(kw)}
                                    className="text-slate-400 hover:text-rose-600 transition"
                                >
                  <Trash2 size={12} />
                </button>
              </span>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div>
                            <p className="font-bold text-slate-800">반복 신고 대상 자동 숨김</p>
                            <p className="text-slate-400 text-[11px]">동일 콘텐츠에 신고 3건 이상 누적 시 자동 숨김</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={autoHide}
                            onChange={(e) => setAutoHide(e.target.checked)}
                            className="size-4 accent-rose-600 rounded"
                        />
                    </div>
                </div>

                {/* 사용자 경고 및 제재 정책 */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                        <ShieldAlert size={18} className="text-rose-600" />
                        <h3 className="text-sm font-bold text-slate-900">사용자 경고 & 정지 기준</h3>
                    </div>

                    <div className="space-y-4 text-xs">
                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                일시 정지 자동 전환 경고 횟수
                            </label>
                            <select
                                value={warningThreshold}
                                onChange={(e) => setWarningThreshold(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 outline-none font-medium text-slate-800"
                            >
                                <option value="3">경고 3회 누적 시 일시 정지 (7일)</option>
                                <option value="5">경고 5회 누적 시 일시 정지 (14일)</option>
                                <option value="10">경고 10회 누적 시 일시 정지 (30일)</option>
                            </select>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100 space-y-2">
                            <p className="font-bold text-slate-800">서비스 점검 모드 설정</p>
                            <p className="text-slate-400 text-[11px]">
                                점검 모드 활성화 시 일반 사용자의 접속 및 체크인이 제한되고 읽기 전용 상태가 됩니다.
                            </p>
                            <button
                                onClick={() => alert("서비스 점검 모드 토글")}
                                className="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-700 hover:bg-slate-100 transition"
                            >
                                점검 모드 비활성화 중
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}