import { AdminRecordsPage } from "@/components/admin-records-page";

export default function ReportsPage() {
  return <AdminRecordsPage type="REPORT" eyebrow="REPORT REVIEW" title="신고 관리 목록" description="신고 항목과 검토 상태를 백엔드에 저장하고 관리합니다." autoRefreshMs={10000} />;
}
