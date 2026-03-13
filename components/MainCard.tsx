"use client";

interface MainCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function MainCard({ children, className = "" }: MainCardProps) {
  return (
    <div
      className={`bg-background rounded-lg border-thin shadow-sm p-6 ${className}`}
    >
      {children}
    </div>
  );
}

