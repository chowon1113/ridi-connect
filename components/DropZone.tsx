"use client";

import { useRef, useState } from "react";

interface DropZoneProps {
  onFilesSelected?: (files: FileList) => void;
  className?: string;
  accept?: string;
  multiple?: boolean;
}

export default function DropZone({
  onFilesSelected,
  className = "",
  accept,
  multiple = true,
}: DropZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0 && onFilesSelected) {
      onFilesSelected(files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={handleFileInputChange}
      />
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`border-dashed-thin rounded-lg p-12 text-center transition-all cursor-pointer ${
          isDragging
            ? "border-point bg-point/10 scale-[1.02]"
            : "hover:border-point hover:bg-point/5"
        } ${className}`}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <svg
            className={`w-12 h-12 transition-colors ${
              isDragging ? "text-point" : "text-text-gray"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p
            className={`transition-colors ${
              isDragging ? "text-point font-medium" : "text-text-gray"
            }`}
          >
            {isDragging
              ? "파일을 여기에 놓으세요"
              : "파일을 여기에 드래그하거나 클릭하여 업로드"}
          </p>
        </div>
      </div>
    </>
  );
}

