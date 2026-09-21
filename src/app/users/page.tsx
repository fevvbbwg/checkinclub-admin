"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { AdminShell, PageHeader } from "@/components/admin-shell";
import { ConfirmDialog } from "@/components/confirm-dialog";

interface AdminUser {
    id: number;
    username: string;
    email: string;
    nickname: string;
    role: string;
    exp: number;
    pt: number;
    vehicleLevel: number;
    vehicleName: string;
    currentStreak: number;
    createdAt: string;
}

export default function UsersPage() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState<AdminUser | null>(null);
    const [adjust, setAdjust] = useState(false);

    // 정석대로 relative path 사용 (Next.js rewrites가 8082 포트로 전달)
    useEffect(() => {
        fetch("/api/admin/users")
            .then((res) => {
                if (!res.ok) throw new Error("데이터를 불러오는 데 실패했습니다.");
                return res.json();
            })
            .then((data: AdminUser[]) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Fetch 에러:", err);
                setLoading(false);
            });
    }, []);

    const filtered = useMemo(() => {
        return users.filter((user) =>
            `${user.nickname || ""}${user.username || ""}${user.email || ""}`
                .toLowerCase()
                .includes(query.toLowerCase())
        );
    }, [users, query]);

    return (
        <AdminShell>
            <section className="p-5 sm:p-8">
                <PageHeader
                    eyebrow="회원 · 목표 · 생활 패턴"
                    title="유저 & 목표 관리"
                    description="백엔드 DB에 등록된 실시간 유저 목록입니다."
                />

                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
                        <label className="flex min-w-60 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
                            <Search size={17} className="text-slate-400" />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="닉네임, 아이디, 이메일 검색"
                                className="w-full text-sm outline-none"
                            />
                        </label>
                        <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                            <SlidersHorizontal size={16} /> 정렬 · 필터
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        {loading ? (
                            <div className="p-8 text-center text-sm text-slate-500">
                                유저 데이터를 불러오는 중입니다...
                            </div>
                        ) : (
                            <table className="w-full min-w-[760px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs text-slate-500">
                                <tr>
                                    <th className="px-5 py-3 font-medium">회원 (ID/닉네임)</th>
                                    <th className="px-5 py-3 font-medium">이메일</th>
                                    <th className="px-5 py-3 font-medium">차량 (레벨)</th>
                                    <th className="px-5 py-3 font-medium">스트릭</th>
                                    <th className="px-5 py-3 font-medium">권한</th>
                                    <th className="px-5 py-3 text-right">상세</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                                            검색 결과 또는 등록된 유저가 없습니다.
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((user) => (
                                        <tr key={user.id} className="border-t border-slate-100">
                                            <td className="px-5 py-4">
                                                <b>{user.nickname || user.username}</b>
                                                <span className="mt-1 block text-xs text-slate-400">
                                                    @{user.username}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-slate-600">{user.email}</td>
                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                                                    {user.vehicleName || "미선택"} (Lv.{user.vehicleLevel})
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 font-medium">{user.currentStreak}일</td>
                                            <td className="px-5 py-4">
                                                <span className={`text-xs font-medium ${user.role === "ROLE_ADMIN" ? "text-purple-600" : "text-emerald-600"}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    onClick={() => setSelected(user)}
                                                    className="font-medium text-blue-600 hover:underline"
                                                >
                                                    상세 보기
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                                </tbody>
                            </table>
                        )}
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
                        <span>총 {users.length}명 중 {filtered.length}명 표시</span>
                        <span>‹ 1 ›</span>
                    </div>
                </div>

                {selected && (
                    <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/40 p-4" role="dialog" aria-modal="true">
                        <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
                            <div className="flex justify-between">
                                <div>
                                    <p className="text-sm text-blue-600">유저 상세 정보 (ID: {selected.id})</p>
                                    <h2 className="mt-1 text-xl font-bold">{selected.nickname || selected.username}</h2>
                                    <p className="mt-1 text-sm text-slate-500">{selected.email}</p>
                                </div>
                                <button onClick={() => setSelected(null)} aria-label="닫기">
                                    <X className="text-slate-400" />
                                </button>
                            </div>

                            <div className="mt-6 grid gap-3 sm:grid-cols-3">
                                <Info title="차량 레벨" value={`Lv.${selected.vehicleLevel}`} />
                                <Info title="현재 스트릭" value={`${selected.currentStreak}일`} />
                                <Info title="보유 포인트" value={`${selected.pt} PT`} />
                            </div>

                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                <Detail title="보유 차량 명칭" text={selected.vehicleName || "없음"} />
                                <Detail title="경험치 (EXP)" text={`${selected.exp} EXP`} />
                                <Detail title="권한" text={selected.role} />
                                <Detail
                                    title="가입일"
                                    text={selected.createdAt ? new Date(selected.createdAt).toLocaleString("ko-KR") : "-"}
                                />
                            </div>

                            <div className="mt-6 flex justify-end gap-2">
                                <button onClick={() => setSelected(null)} className="rounded-lg px-4 py-2 text-sm font-medium">
                                    닫기
                                </button>
                                <button onClick={() => setAdjust(true)} className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800">
                                    EXP/레벨 조정
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {adjust && (
                    <ConfirmDialog
                        title="EXP/레벨 조정"
                        description="슈퍼관리자 권한이 필요한 조치입니다. 실제 연동 시 증감값과 사유를 감사 로그에 보관합니다."
                        reasonLabel="조정 사유 및 증감값"
                        confirmLabel="조정 요청"
                        onClose={() => setAdjust(false)}
                        onConfirm={() => setAdjust(false)}
                    />
                )}
            </section>
        </AdminShell>
    );
}

function Info({ title, value }: { title: string; value: string }) {
    return (
        <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">{title}</p>
            <p className="mt-1 font-bold">{value}</p>
        </div>
    );
}

function Detail({ title, text }: { title: string; text: string }) {
    return (
        <div>
            <p className="text-xs font-medium text-slate-500">{title}</p>
            <p className="mt-1 text-sm leading-6 text-slate-700">{text}</p>
        </div>
    );
}