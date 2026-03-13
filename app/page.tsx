"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import MainCard from "@/components/MainCard";
import DropZone from "@/components/DropZone";

const EMAIL_ADDRESSES = [
  { email: "chowon@proby.io", label: "Chowon" },
  { email: "chris@proby.io", label: "Chris" },
  { email: "yubin@proby.io", label: "Yubin" },
];

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleFilesSelected = (files: FileList) => {
    const fileArray = Array.from(files);
    setUploadedFiles((prev) => [...prev, ...fileArray]);
    
    // 파일 정보 콘솔 출력 (실제 업로드 로직은 여기에 추가)
    console.log("선택된 파일들:", fileArray.map((f) => ({
      name: f.name,
      size: f.size,
      type: f.type,
    })));
  };

  const handleSendDocument = async () => {
    if (uploadedFiles.length === 0) {
      alert("업로드된 파일이 없습니다.");
      return;
    }

    setIsSending(true);
    setSendStatus(null);

    try {
      let successCount = 0;

      for (const { email } of EMAIL_ADDRESSES) {
        const formData = new FormData();
        uploadedFiles.forEach((file) => {
          formData.append("files", file);
        });
        formData.append("to", email);

        const response = await fetch("/api/send-email", {
          method: "POST",
          body: formData,
        });

        if (response.ok) {
          successCount += 1;
        }
      }

      if (successCount > 0) {
        setSendStatus({
          success: true,
          message: "이메일 전송 완료",
        });
      } else {
        setSendStatus({
          success: false,
          message: "이메일 전송 실패",
        });
      }
    } catch {
      setSendStatus({
        success: false,
        message: "이메일 전송 중 오류가 발생했습니다.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl space-y-6">
          <MainCard>
            <DropZone onFilesSelected={handleFilesSelected} />
          </MainCard>

          {uploadedFiles.length > 0 && (
            <>
              <MainCard>
                <h2 className="text-lg font-semibold text-text-dark mb-4">
                  업로드된 파일 ({uploadedFiles.length})
                </h2>
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-background-light rounded-lg border-thin"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-dark truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-text-gray">
                          {(file.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setUploadedFiles((prev) =>
                            prev.filter((_, i) => i !== index)
                          );
                        }}
                        className="ml-4 text-text-gray hover:text-red-500 transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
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
                  ))}
                </div>
              </MainCard>

              <MainCard>
                <h2 className="text-lg font-semibold text-text-dark mb-4">
                  이메일로 전송
                </h2>
                <button
                  onClick={handleSendDocument}
                  disabled={isSending}
                  className={`w-full px-6 py-4 rounded-lg border-thin transition-all font-medium ${
                    isSending
                      ? "bg-point text-white border-point cursor-wait"
                      : "bg-point text-white border-point hover:bg-point/90 hover:shadow-md"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSending ? "전송 중..." : "Send Document"}
                </button>
                {sendStatus && (
                  <div
                    className={`mt-3 text-sm p-2 rounded-lg ${
                      sendStatus.success
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {sendStatus.message}
                  </div>
                )}
              </MainCard>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

