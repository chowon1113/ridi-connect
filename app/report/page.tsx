import { readFile } from "fs/promises";
import path from "path";
import TopBar from "@/components/TopBar";

export default async function ReportPage() {
  const reportPath = path.join(
    process.cwd(),
    "public",
    "reports",
    "인터뷰 결과 분석.md"
  );
  let markdownText = "";
  let readError = false;

  try {
    markdownText = await readFile(reportPath, "utf-8");
  } catch (error) {
    console.error("Report markdown read error:", error);
    readError = true;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 p-6">
        <div className="rounded-lg border-thin bg-background">
          <div className="border-b border-gray-200 px-5 py-4 flex items-center justify-between gap-4">
            <h1 className="text-lg font-semibold text-text-dark">Report</h1>
            <a
              href="/reports/%EC%9D%B8%ED%84%B0%EB%B7%B0%20%EA%B2%B0%EA%B3%BC%20%EB%B6%84%EC%84%9D.md"
              download="인터뷰 결과 분석.md"
              className="inline-flex items-center rounded-lg border-thin bg-point px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              Download MD
            </a>
          </div>

          {readError ? (
            <div className="p-5 text-sm text-red-600">
              Report 파일을 불러오지 못했습니다. `public/reports/인터뷰 결과 분석.md`
              경로를 확인해주세요.
            </div>
          ) : (
            <div className="p-5">
              <pre className="whitespace-pre-wrap break-words text-sm leading-7 text-text-dark">
                {markdownText}
              </pre>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

