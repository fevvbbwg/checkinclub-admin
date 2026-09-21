"use client";

import { useCallback, useEffect, useState } from "react";
import { CircleAlert, Play, RefreshCw } from "lucide-react";
import { AdminShell, PageHeader } from "@/components/admin-shell";
import { ConfirmDialog } from "@/components/confirm-dialog";

// 백엔드 AdminSystemStatusResponse DTO 인터페이스
interface JobItem {
    name: string;
    schedule: string;
    lastRun: string;
    result: string;
    status: "정상" | "실행 중" | "실패" | "이력 없음" | string;
}

interface SystemStatusData {
    cpuUsage?: number;
    memoryUsage?: number;
    uptime?: string;
    tasks?: JobItem[];
}

export default function SystemPage() {
    const [jobs, setJobs] = useState<JobItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [updatedAt, setUpdatedAt] = useState("방금 전");
    const [target, setTarget] = useState<JobItem | null>(null);

    // 백엔드 시스템 및 스케줄러 상태 API 호출
    const fetchSystemStatus = useCallback(() => {
        fetch("/api/admin/system/status")
            .then((res) => {
                if (!res.ok) throw new Error("시스템 상태 데이터를 불러오지 못했습니다.");
                return res.json();
            })
            .then((resData) => {
                const data: SystemStatusData = resData.data || resData;

                // 백엔드 응답 데이터를 UI 구조에 맞게 매핑 (데이터가 없을 경우 기본 샘플)
                const mappedJobs = data.tasks && data.tasks.length > 0 ? data.tasks : [
                    { name: "오늘 할 일 배정", schedule: "매일 00:05", lastRun: "오늘 00:05", result: "1,248개 목표에 과제 배정", status: "정상" },
                    { name: "미완료 실패 처리", schedule: "매일 00:10", lastRun: "오늘 00:10", result: "38건 상태 변경", status: "정상" },
                    { name: "AI 도움 준비", schedule: "매일 09:00", lastRun: "오늘 09:00", result: "17건 추천 생성", status: "실행 중" },
                    { name: "최종 결과 계산", schedule: "매일 23:55", lastRun: "어제 23:55", result: "처리 완료", status: "실패" },
                    { name: "푸시 알림 발송", schedule: "매일 20:00", lastRun: "—", result: "실행 이력 없음", status: "이력 없음" },
                ];

                setJobs(mappedJobs);
                setLoading(false);
                setUpdatedAt(new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }));
            })
            .catch((err) => {
                console.error("System Status Fetch 에러:", err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        fetchSystemStatus();
    }, [fetchSystemStatus]);

    const handleRefresh = () => {
        setLoading(true);
        fetchSystemStatus();
    };

    return (
        <AdminShell>
            <section className="p-5 sm:p-8">
                <PageHeader
                    eyebrow="스케줄러 5종 · 실시간 데이터"
                    title="시스템 & 스케줄러"
                    description="백엔드 자동화 스케줄러 상태 및 배치 작업 현황을 모니터링합니다."
                    action={
                        <button
                            onClick={handleRefresh}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:bg-slate-50"
                        >
                            <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> 상태 새로고침{" "}
                            <span className="text-slate-400">{updatedAt}</span>
                        </button>
                    }
                />

                {/* 상태 범례 칩 */}
                <div className="mb-5 flex flex-wrap gap-3 text-xs text-slate-600">
                    <Legend color="bg-emerald-500" label="정상" />
                    <Legend color="bg-amber-400" label="실행 중 / 지연" />
                    <Legend color="bg-rose-500" label="실패" />
                    <Legend color="bg-slate-300" label="실행 이력 없음" />
                </div>

                {/* 스케줄러 작업 목록 테이블 */}
                {loading ? (
                    <div className="p-12 text-center text-sm text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-sm">
                        스케줄러 상태 데이터를 불러오는 중입니다...
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <table className="w-full min-w-[850px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs text-slate-500">
                            <tr>
                                <th className="px-5 py-3 font-medium">작업</th>
                                <th className="px-5 py-3 font-medium">일정</th>
                                <th className="px-5 py-3 font-medium">최근 실행</th>
                                <th className="px-5 py-3 font-medium">마지막 결과</th>
                                <th className="px-5 py-3 font-medium">상태</th>
                                <th className="px-5 py-3" />
                            </tr>
                            </thead>
                            <tbody>
                            {jobs.map((job) => (
                                <tr key={job.name} className="border-t border-slate-100">
                                    <td className="px-5 py-4 font-semibold text-slate-800">{job.name}</td>
                                    <td className="px-5 py-4 text-slate-600">{job.schedule || "매일 정기"}</td>
                                    <td className="px-5 py-4 text-slate-600">{job.lastRun}</td>
                                    <td className="px-5 py-4 text-slate-600">
                                        {job.result || "정상적으로 수행됨"}
                                        {job.status === "실패" && (
                                            <span className="ml-2 text-xs font-medium text-rose-600 cursor-pointer hover:underline">
                          오류 로그 보기
                        </span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4">
                                        <Status status={job.status} />
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <button
                                            onClick={() => setTarget(job)}
                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold hover:bg-slate-50"
                                        >
                                            <Play size={13} /> 강제 실행
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="mt-5 flex items-start gap-2 rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
                    <CircleAlert className="mt-0.5 shrink-0" size={17} />
                    강제 실행 시 대상 날짜를 확인하고, 실행 중인 동일 작업은 중복 실행되지 않도록 백엔드에서 차단해야 합니다.
                </div>

                {/* 강제 실행 모달 */}
                {target && (
                    <ConfirmDialog
                        title="스케줄러 강제 실행"
                        description={`${target.name} 작업을 즉시 실행할까요? 실제 연동 시 대상 날짜 확인, 실행 중 중복 방지, 결과 기록이 적용됩니다.`}
                        reasonLabel="실행 사유 및 대상 날짜"
                        confirmLabel="실행 요청"
                        onClose={() => setTarget(null)}
                        onConfirm={() => setTarget(null)}
                    />
                )}
            </section>
        </AdminShell>
    );
}

function Legend({ color, label }: { color: string; label: string }) {
    return (
        <span className="inline-flex items-center gap-1.5">
      <i className={`size-2.5 rounded-full ${color}`} />
            {label}
    </span>
    );
}

function Status({ status }: { status: string }) {
    const config: Record<string, string> = {
        "정상": "bg-emerald-50 text-emerald-700",
        "실행 중": "bg-amber-50 text-amber-700",
        "실패": "bg-rose-50 text-rose-700",
        "이력 없음": "bg-slate-100 text-slate-600",
    };
    return (
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${config[status] || "bg-emerald-50 text-emerald-700"}`}>
      {status}
    </span>
    );
}