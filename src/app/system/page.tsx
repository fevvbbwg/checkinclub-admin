"use client";

import { type ReactNode, useCallback, useEffect, useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import { getAdminSystemStatus, watchAdminRecordEvents, type AdminSystemStatus } from "@/services/adminApi";
import { Cpu, RefreshCw, Server } from "lucide-react";

export default function SystemStatusPage() {
  const [status, setStatus] = useState<AdminSystemStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      setStatus(await getAdminSystemStatus(signal));
    } catch (cause) {
      if (!signal?.aborted) setError(cause instanceof Error ? cause.message : "시스템 상태를 불러오지 못했습니다.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const load = () => {
      controller?.abort();
      controller = new AbortController();
      const request = controller;
      getAdminSystemStatus(request.signal)
        .then((value) => { if (active && !request.signal.aborted) { setStatus(value); setError(""); } })
        .catch((cause) => {
          if (active && !request.signal.aborted) setError(cause instanceof Error ? cause.message : "시스템 상태를 불러오지 못했습니다.");
        })
        .finally(() => { if (active && !request.signal.aborted) setLoading(false); });
    };
    load();
    const events = new AbortController();
    void watchAdminRecordEvents("ALL", load, events.signal);
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, 5000);
    return () => { active = false; controller?.abort(); events.abort(); window.clearInterval(interval); };
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="SYSTEM STATUS"
        title="시스템 상태"
        description="백엔드에서 제공하는 CPU·메모리 사용률과 가동 시간입니다."
        action={<button onClick={() => void refresh()} disabled={loading} className="flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"><RefreshCw size={15} />새로고침</button>}
      />
      {error && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <MetricCard label="CPU 사용률" value={status?.cpuUsage == null ? "측정 불가" : `${status.cpuUsage}%`} icon={<Cpu size={16} />} />
        <MetricCard label="메모리 사용률" value={status?.memoryUsage == null ? "측정 불가" : `${status.memoryUsage}%`} icon={<Server size={16} />} />
        <MetricCard label="가동 시간" value={status?.uptime ?? "—"} icon={<RefreshCw size={16} />} />
      </div>

    </div>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-2 flex items-center justify-between text-slate-500"><span className="text-xs font-semibold">{label}</span>{icon}</div><p className="text-2xl font-bold text-slate-900">{value}</p></div>;
}
