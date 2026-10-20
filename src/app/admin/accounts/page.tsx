"use client";

import { type FormEvent, useEffect, useState } from "react";
import { PageHeader } from "@/components/admin-shell";
import { createAdminUser, getAdminUsers, watchAdminRecordEvents, type AdminUser } from "@/services/adminApi";

const emptyForm = { username: "", email: "", nickname: "", password: "" };

export default function AdminAccountsPage() {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const load = () => {
      controller?.abort();
      controller = new AbortController();
      const request = controller;
      getAdminUsers("", 0, 100, request.signal).then((page) => {
        if (active && !request.signal.aborted) {
          setAdmins(page.content.filter((user) => user.role === "ROLE_ADMIN"));
          setError("");
        }
      }).catch((cause) => {
        if (active && !request.signal.aborted) setError(cause instanceof Error ? cause.message : "관리자 목록을 불러오지 못했습니다.");
      }).finally(() => { if (active && !request.signal.aborted) setLoading(false); });
    };
    load();
    const events = new AbortController();
    void watchAdminRecordEvents("USER_ACTIVITY", load, events.signal);
    const interval = window.setInterval(load, 10000);
    return () => { active = false; controller?.abort(); events.abort(); window.clearInterval(interval); };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    try { const created = await createAdminUser(form); setAdmins((current) => [created, ...current]); setForm(emptyForm); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "관리자를 추가하지 못했습니다."); }
    finally { setSaving(false); }
  }

  return <div>
    <PageHeader eyebrow="ADMIN ACCOUNTS" title="관리자 계정" description="회원 DB의 관리자 역할 계정을 조회하고 새 관리자를 추가합니다." />
    {error && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    <form onSubmit={submit} className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2">
      <input required maxLength={50} value={form.username} onChange={(e) => setForm({...form,username:e.target.value})} placeholder="아이디" className="rounded-lg border px-3 py-2 text-sm" />
      <input required type="email" maxLength={100} value={form.email} onChange={(e) => setForm({...form,email:e.target.value})} placeholder="이메일" className="rounded-lg border px-3 py-2 text-sm" />
      <input required value={form.nickname} onChange={(e) => setForm({...form,nickname:e.target.value})} placeholder="표시 이름" className="rounded-lg border px-3 py-2 text-sm" />
      <input required type="password" minLength={10} autoComplete="new-password" value={form.password} onChange={(e) => setForm({...form,password:e.target.value})} placeholder="임시 비밀번호 (10자 이상)" className="rounded-lg border px-3 py-2 text-sm" />
      <button disabled={saving} className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50 sm:col-span-2">{saving ? "저장 중..." : "관리자 계정 생성"}</button>
    </form>
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="w-full min-w-[680px] text-left text-xs">
      <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-500"><tr><th className="p-4">관리자</th><th className="p-4">이메일</th><th className="p-4">상태</th><th className="p-4">등록일</th></tr></thead>
      <tbody className="divide-y divide-slate-100 text-slate-700">{loading ? <tr><td colSpan={4} className="p-8 text-center text-slate-400">불러오는 중...</td></tr> : admins.length ? admins.map((user) => <tr key={user.id}><td className="p-4"><p className="font-semibold">{user.nickname}</p><p className="text-[11px] text-slate-400">{user.username}</p></td><td className="p-4">{user.email}</td><td className="p-4">{user.status}</td><td className="p-4">{user.createdAt?.slice(0,10) ?? "—"}</td></tr>) : <tr><td colSpan={4} className="p-8 text-center text-slate-400">관리자 계정이 없습니다.</td></tr>}</tbody>
    </table></div>
  </div>;
}
