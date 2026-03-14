"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import MainCard from "@/components/MainCard";
import DropZone from "@/components/DropZone";

type ResumeItem = {
  id: string;
  file: File;
  personName: string;
};

function extractPersonName(fileName: string): string {
  const withoutExtension = fileName.replace(/\.[^/.]+$/, "");
  const normalized = withoutExtension.replace(/[_-]+/g, " ").trim();
  const nameOnly = normalized
    .replace(/\b(resume|cv|이력서|최종|v\d+)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();

  return nameOnly.length > 0 ? nameOnly : withoutExtension;
}

export default function Home() {
  const [resumes, setResumes] = useState<ResumeItem[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);

  const handleFilesSelected = (files: FileList) => {
    const fileArray = Array.from(files);
    const newItems: ResumeItem[] = fileArray.map((file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      personName: extractPersonName(file.name),
    }));

    setResumes((prev) => {
      const merged = [...prev, ...newItems];
      if (!selectedResumeId && merged.length > 0) {
        setSelectedResumeId(merged[0].id);
      }
      return merged;
    });
  };

  const handleRemoveResume = (resumeId: string) => {
    setResumes((prev) => {
      const next = prev.filter((item) => item.id !== resumeId);
      if (selectedResumeId === resumeId) {
        setSelectedResumeId(next.length > 0 ? next[0].id : null);
      }
      return next;
    });
  };

  const selectedResume = resumes.find((item) => item.id === selectedResumeId) ?? null;

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 p-4 md:p-6">
        <div className="w-full max-w-6xl mx-auto space-y-6">
          <MainCard>
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-text-dark">
                이력서 업로드
              </h2>
              <DropZone onFilesSelected={handleFilesSelected} />
              <p className="text-xs text-text-gray">
                여러 개의 이력서를 한 번에 업로드할 수 있습니다.
              </p>
            </div>
          </MainCard>

          {resumes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
              <div className="md:sticky md:top-6">
                <MainCard>
                  <h2 className="text-lg font-semibold text-text-dark mb-4">
                    후보자 목록 ({resumes.length})
                  </h2>
                  <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                    {resumes.map((resume) => (
                      <button
                        key={resume.id}
                        onClick={() => setSelectedResumeId(resume.id)}
                        className={`w-full text-left p-3 rounded-lg border-thin transition-colors ${
                          selectedResumeId === resume.id
                            ? "bg-point/10 border-point"
                            : "bg-background-light hover:bg-background"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-text-dark truncate">
                              {resume.personName}
                            </p>
                            <p className="text-xs text-text-gray truncate">
                              {resume.file.name}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveResume(resume.id);
                            }}
                            className="ml-2 text-text-gray hover:text-red-500 transition-colors"
                            aria-label={`${resume.file.name} 삭제`}
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </div>
                      </button>
                    ))}
                  </div>
                </MainCard>
              </div>

              <MainCard>
                <h2 className="text-lg font-semibold text-text-dark mb-4">
                  Personalized Interview Questions
                </h2>
                {selectedResume ? (
                  <div className="space-y-3">
                    <div className="rounded-lg border-thin bg-background-light p-3">
                      <p className="text-sm text-text-gray">선택된 후보자</p>
                      <p className="text-base font-semibold text-text-dark">
                        {selectedResume.personName}
                      </p>
                    </div>
                    <div className="rounded-lg border-thin p-6 min-h-[420px]">
                      <p className="text-sm text-text-gray">
                        (blank) 인터뷰 질문 생성 로직이 준비되면 이 영역에{" "}
                        <span className="text-text-dark font-medium">
                          {selectedResume.personName}
                        </span>
                        님의 personalized interview questions가 표시됩니다.
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-text-gray">
                    후보자를 선택하면 personalized interview questions 영역이 표시됩니다.
                  </p>
                )}
              </MainCard>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

