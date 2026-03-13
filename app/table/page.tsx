import { readFile } from "fs/promises";
import path from "path";
import TopBar from "@/components/TopBar";

function parseCsv(content: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < content.length; i += 1) {
    const ch = content[i];
    const next = content[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (ch === "," && !inQuotes) {
      row.push(cell);
      cell = "";
      continue;
    }

    if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") {
        i += 1;
      }
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }

    cell += ch;
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((c) => c.trim().length > 0));
}

function isAutoWidthHeader(header: string): boolean {
  const normalized = header.trim();
  return (
    normalized === "No." ||
    normalized === "Responded at" ||
    normalized === "성함을 입력해주세요."
  );
}

export default async function TablePage() {
  const csvPath = path.join(process.cwd(), "public", "csv", "0226designteam.csv");
  const excludedHeaders = new Set([
    "Status",
    "User group",
    "Coverage",
    "Response Quality",
    "Include in analysis",
  ]);
  let headers: string[] = [];
  let bodyRows: string[][] = [];
  let readError = false;

  try {
    const csvText = await readFile(csvPath, "utf-8");
    const parsed = parseCsv(csvText);
    const rawHeaders = parsed[0] ?? [];
    const visibleIndexes = rawHeaders
      .map((header, index) => ({ header: header.trim(), index }))
      .filter(({ header }) => !excludedHeaders.has(header))
      .map(({ index }) => index);

    headers = visibleIndexes.map((index) => rawHeaders[index] ?? "");
    bodyRows = parsed
      .slice(1)
      .map((row) => visibleIndexes.map((index) => row[index] ?? ""));
  } catch (error) {
    console.error("CSV read error:", error);
    readError = true;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 p-6">
        <div className="rounded-lg border-thin bg-background">
          <div className="border-b border-gray-200 px-5 py-4 flex items-center justify-between gap-4">
            <h1 className="text-lg font-semibold text-text-dark">Table</h1>
            <a
              href="/csv/0226designteam.csv"
              download="0226designteam.csv"
              className="inline-flex items-center rounded-lg border-thin bg-point px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              Download CSV
            </a>
          </div>

          {readError ? (
            <div className="p-5 text-sm text-red-600">
              CSV 파일을 불러오지 못했습니다. `public/csv/0226designteam.csv` 파일을 확인해주세요.
            </div>
          ) : headers.length === 0 ? (
            <div className="p-5 text-sm text-text-gray">표시할 CSV 데이터가 없습니다.</div>
          ) : (
            <div className="overflow-auto">
              <table
                className="border-collapse text-sm"
                style={{
                  minWidth: `${headers.reduce(
                    (sum, header) => sum + (isAutoWidthHeader(header) ? 0 : 500),
                    0
                  )}px`,
                }}
              >
                <thead className="bg-[#F8F9FB]">
                  <tr>
                    {headers.map((header, index) => (
                      <th
                        key={`${header}-${index}`}
                        className={`border-b border-gray-200 px-4 py-3 text-left font-semibold text-text-dark align-top ${
                          isAutoWidthHeader(header) ? "whitespace-nowrap" : "w-[500px]"
                        }`}
                      >
                        <div
                          className={
                            isAutoWidthHeader(header)
                              ? "whitespace-nowrap"
                              : "whitespace-normal break-words leading-6"
                          }
                        >
                          {header}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bodyRows.map((row, rowIndex) => (
                    <tr
                      key={`row-${rowIndex}`}
                      className={rowIndex % 2 === 0 ? "bg-[#F4F8FD]" : "bg-background"}
                    >
                      {headers.map((header, colIndex) => (
                        <td
                          key={`cell-${rowIndex}-${colIndex}`}
                          className={`align-top border-b border-gray-200 px-4 py-4 text-text-dark ${
                            isAutoWidthHeader(header) ? "whitespace-nowrap" : "w-[500px]"
                          }`}
                        >
                          <div
                            className={
                              isAutoWidthHeader(header)
                                ? "whitespace-nowrap"
                                : "whitespace-pre-wrap break-words max-h-44 overflow-hidden"
                            }
                          >
                            {row[colIndex] ?? ""}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

