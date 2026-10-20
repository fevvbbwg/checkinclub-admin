"use client";

import { type FormEvent, useCallback, useEffect, useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import { getAdminRecords, sendAdminPush, watchAdminRecordEvents, type AdminRecord } from "@/services/adminApi";

export default function PushPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [deepLink, setDeepLink] = useState("");
  const [history, setHistory] = useState<AdminRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const refresh = useCallback(async (signal?: AbortSignal) => {
    try { const data = await getAdminRecords("PUSH", "", signal); if (!signal?.aborted) setHistory(data); }
    catch (cause) { if (!signal?.aborted) setError(cause instanceof Error ? cause.message : "발송 이력을 불러오지 못했습니다."); }
    finally { if (!signal?.aborted) setLoading(false); }
  }, []);

  useEffect(() => {
    let request: AbortController | undefined;
    const events = new AbortController();
    const load = () => {
      request?.abort();
      request = new AbortController();
      void refresh(request.signal);
    };
    load();
    void watchAdminRecordEvents("PUSH", load, events.signal);
    const interval = window.setInterval(load, 10000);
    return () => { request?.abort(); events.abort(); window.clearInterval(interval); };
  }, [refresh]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!window.confirm("활성 상태이며 푸시 토큰이 등록된 회원 전체에게 알림을 발송할까요?")) return;
    setSending(true); setError(""); setMessage("");
    try {
      const result = await sendAdminPush(title, body, deepLink);
      setMessage(`${result.recipientCount}명에게 발송 요청을 보냈습니다.`);
      setTitle(""); setBody(""); setDeepLink("");
      await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "푸시 발송에 실패했습니다."); }
    finally { setSending(false); }
  }

  return <div>
    <PageHeader eyebrow="PUSH NOTIFICATIONS" title="푸시 알림 발송" description="활성 계정 중 푸시 토큰이 등록된 회원에게 Expo 푸시를 발송합니다." />
    {error && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    {message && <p role="status" className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
    <form onSubmit={(event) => void submit(event)} className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <input required maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="알림 제목" className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
      <textarea required maxLength={500} rows={4} value={body} onChange={(event) => setBody(event.target.value)} placeholder="알림 내용" className="resize-y rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
      <input maxLength={200} value={deepLink} onChange={(event) => setDeepLink(event.target.value)} placeholder="앱 이동 경로 (선택)" className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
      <button disabled={sending} className="ml-auto rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{sending ? "발송 요청 중..." : "확인 후 전체 발송"}</button>
    </form>
    <h2 className="mb-3 text-sm font-bold text-slate-800">발송 이력</h2>
    <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">{loading ? <p className="p-8 text-center text-sm text-slate-400">불러오는 중...</p> : history.length ? history.map((item) => <article key={item.id} className="p-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold text-slate-900">{item.title}</p><span className="text-xs text-slate-500">{item.status} · {item.metadata || "수신 정보 없음"}</span></div><p className="mt-2 text-sm text-slate-600">{item.content}</p><p className="mt-2 text-[11px] text-slate-400">{item.actorName} · {item.createdAt ? new Date(item.createdAt).toLocaleString("ko-KR") : ""}</p></article>) : <p className="p-8 text-center text-sm text-slate-400">발송 이력이 없습니다.</p>}</div>
  </div>;
}
