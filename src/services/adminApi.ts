import { fetchApi } from "@/lib/api-client";

// 대시보드 요약 응답 타입 정의
export interface DashboardSummaryResponse {
    totalUsers: number;
    todayCheckins: number;
    activeCrews: number;
    systemLoad: number;
}

export interface ApiPage<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
}

export interface AdminUser {
    id: number;
    username: string;
    email: string;
    nickname: string;
    role: string;
    status: string;
    exp: number;
    pt: number;
    vehicleLevel: number;
    vehicleName: string;
    currentStreak: number;
    createdAt: string | null;
}

export interface AdminCrew {
    crewId: number;
    name: string;
    crewType: string;
    description: string | null;
    trackTheme: string | null;
    isPublic: boolean;
    maxMembers: number;
    currentMembersCount: number;
    coverImageUrl: string | null;
    status: string;
    endDate: string | null;
    createdAt: string | null;
}

export interface AdminCheckIn {
    checkInId: number;
    userId: number | null;
    nickname: string | null;
    goalTitle: string | null;
    actionTitle: string | null;
    checkinDate: string | null;
    checkinTime: string | null;
    note: string | null;
    proofImageUrl: string | null;
    status: string | null;
    likeCount: number;
    commentCount: number;
}

export interface AdminSystemStatus {
    cpuUsage: number;
    memoryUsage: number;
    uptime: string;
    tasks: { name: string; status: string; lastRun: string }[];
}

export interface AdminAiStatus {
  acceptanceRate: number;
  acceptedCount: number;
  rejectedCount: number;
}

export interface AdminGoal {
  id: number;
  title: string;
  raceCourse: string;
  goalType: string;
  username: string;
  nickname: string;
  completionRate: number;
  status: string;
  isAiGenerated: boolean;
  startDate: string | null;
  targetDate: string | null;
}

export interface AdminRecord {
  id: number;
  recordType: string;
  title: string;
  content: string | null;
  status: string;
  priority: string;
  assignee: string | null;
  relatedId: number | null;
  actorName: string | null;
  metadata: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminRecordInput {
  type?: string;
  title?: string;
  content?: string;
  status?: string;
  priority?: string;
  assignee?: string;
  relatedId?: number;
  metadata?: string;
}

export interface AdminStatsSummary {
  totalUsers: number;
  totalCheckins: number;
  todayCheckins: number;
  activeCrews: number;
  totalGoals: number;
  activeGoals: number;
  totalReports: number;
  openReports: number;
  totalPushRequests: number;
}

/**
 * 관리자 대시보드 요약 통계 조회
 * GET /api/admin/dashboard/summary
 */
export const getDashboardSummary = (options?: Pick<RequestInit, "headers" | "signal">) =>
    fetchApi<{ data: DashboardSummaryResponse }>("/api/admin/dashboard/summary", options)
        .then((response) => response.data);

export async function getAdminUsers(search = "", page = 0, size = 100, signal?: AbortSignal) {
    const params = new URLSearchParams({ page: String(page), size: String(size) });
    if (search.trim()) params.set("search", search.trim());
    const response = await fetchApi<{ data: ApiPage<AdminUser> }>(
        `/api/admin/users?${params.toString()}`,
        { signal },
    );
    return response.data;
}

export async function deleteAdminUser(userId: number) {
    return fetchApi<{ data: null }>(`/api/admin/users/${userId}`, { method: "DELETE" });
}

export async function getAdminUserDataExport(userId: number) {
  const response = await fetchApi<{ data: unknown }>(`/api/admin/users/${userId}/data-export`);
  return response.data;
}

export async function fulfillAdminDeletionRequest(requestId: number) {
  const response = await fetchApi<{ data: AdminRecord }>(`/api/admin/records/${requestId}/fulfill-deletion`, { method: "DELETE" });
  return response.data;
}

export async function createAdminUser(input: { username: string; email: string; nickname: string; password: string }) {
    const response = await fetchApi<{ data: AdminUser }>("/api/admin/users", { method: "POST", body: JSON.stringify(input) });
    return response.data;
}

export async function updateAdminUserStatus(userId: number, status: "ACTIVE" | "SUSPENDED") {
    const response = await fetchApi<{ data: AdminUser }>(`/api/admin/users/${userId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
    });
    return response.data;
}

export async function adjustAdminUserRewards(userId: number, expDelta: number, ptDelta: number, reason: string) {
    const response = await fetchApi<{ data: AdminUser }>(`/api/admin/users/${userId}/rewards`, {
        method: "POST",
        body: JSON.stringify({ expDelta, ptDelta, reason }),
    });
    return response.data;
}

export async function getAdminCrews(search = "", page = 0, size = 100, signal?: AbortSignal) {
    const params = new URLSearchParams({ page: String(page), size: String(size) });
    if (search.trim()) params.set("search", search.trim());
    const response = await fetchApi<{ data: ApiPage<AdminCrew> }>(
        `/api/admin/crews?${params.toString()}`,
        { signal },
    );
    return response.data;
}

export async function deleteAdminCrew(crewId: number) {
    return fetchApi<{ data: null }>(`/api/admin/crews/${crewId}`, { method: "DELETE" });
}

export async function getAdminCheckins(filter = "ALL", page = 0, size = 100, signal?: AbortSignal) {
    const params = new URLSearchParams({ filter, page: String(page), size: String(size) });
    const response = await fetchApi<{ data: ApiPage<AdminCheckIn> }>(
        `/api/admin/checkins?${params.toString()}`,
        { signal },
    );
    return response.data;
}

export async function deleteAdminCheckin(checkInId: number) {
    return fetchApi<{ data: null }>(`/api/admin/checkins/${checkInId}`, { method: "DELETE" });
}

export async function getAdminSystemStatus(signal?: AbortSignal) {
    const response = await fetchApi<{ data: AdminSystemStatus }>("/api/admin/system/status", { signal });
    return response.data;
}

export async function getAdminAiStatus(signal?: AbortSignal) {
    const response = await fetchApi<{ data: AdminAiStatus }>("/api/admin/ai/status", { signal });
    return response.data;
}

export function getAdminGoals(signal?: AbortSignal) {
  return fetchApi<AdminGoal[]>("/api/admin/goals", { signal });
}

export async function getAdminRecords(type: string, search = "", signal?: AbortSignal) {
  const params = new URLSearchParams({ type, size: "100" });
  if (search.trim()) params.set("search", search.trim());

  const loadPage = async (page: number) => {
    params.set("page", String(page));
    const response = await fetchApi<unknown>(`/api/admin/records?${params.toString()}`, { signal });
    const payload = typeof response === "object" && response !== null && "data" in response
      ? response.data
      : response;

    if (Array.isArray(payload)) {
      return { content: payload as AdminRecord[], totalPages: 1 };
    }

    if (typeof payload === "object" && payload !== null) {
      const pageData = payload as { content?: unknown; records?: unknown; items?: unknown; totalPages?: unknown };
      const content = Array.isArray(pageData.content)
        ? pageData.content
        : Array.isArray(pageData.records)
          ? pageData.records
          : Array.isArray(pageData.items)
            ? pageData.items
            : null;

      if (content) {
        return {
          content: content as AdminRecord[],
          totalPages: typeof pageData.totalPages === "number" ? pageData.totalPages : 1,
        };
      }
    }

    throw new Error("관리자 데이터 응답 형식을 확인할 수 없습니다.");
  };

  const firstPage = await loadPage(0);
  const records = [...firstPage.content];

  // Keep the existing list-based UI contract while requesting bounded pages.
  for (let firstPageNumber = 1; firstPageNumber < firstPage.totalPages; firstPageNumber += 4) {
    const pageNumbers = Array.from(
      { length: Math.min(4, firstPage.totalPages - firstPageNumber) },
      (_, index) => firstPageNumber + index,
    );
    const pages = await Promise.all(pageNumbers.map(loadPage));
    records.push(...pages.flatMap((page) => page.content));
  }

  return records;
}

export async function createAdminRecord(input: AdminRecordInput & { type: string }) {
  const response = await fetchApi<{ data: AdminRecord }>("/api/admin/records", { method: "POST", body: JSON.stringify(input) });
  return response.data;
}

export async function updateAdminRecord(id: number, input: AdminRecordInput) {
  const response = await fetchApi<{ data: AdminRecord }>(`/api/admin/records/${id}`, { method: "PATCH", body: JSON.stringify(input) });
  return response.data;
}

export async function archiveAdminRecord(id: number) {
  const response = await fetchApi<{ data: AdminRecord }>(`/api/admin/records/${id}`, { method: "DELETE" });
  return response.data;
}

export async function getAdminStatsSummary(signal?: AbortSignal) {
  const response = await fetchApi<{ data: AdminStatsSummary }>("/api/admin/stats/summary", { signal });
  return response.data;
}

export async function sendAdminPush(title: string, body: string, deepLink = "") {
  const response = await fetchApi<{ data: { recipientCount: number }; message: string }>("/api/admin/push/send", {
    method: "POST",
    body: JSON.stringify({ title, body, deepLink }),
  });
  return response.data;
}
