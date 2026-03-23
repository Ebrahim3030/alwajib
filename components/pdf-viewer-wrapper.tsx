"use client";

import dynamic from "next/dynamic";

// الاستيراد الديناميكي مع تعطيل SSR هو المفتاح لحل مشكلة 'canvas'
const PdfClientViewer = dynamic(
  () => import("@/components/pdf-client-viewer"),
  { 
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center">جاري تحميل قارئ الملفات...</div>
  }
);

export const PdfViewerWrapper = ({ url }: { url: string }) => {
  return (
    <div className="h-full w-full">
      <PdfClientViewer fileUrl={url} />
    </div>
  );
};