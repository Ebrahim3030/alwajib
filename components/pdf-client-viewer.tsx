"use client";

import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";

// استيراد الأنماط الضرورية لـ React PDF Viewer
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

interface PdfClientViewerProps {
  fileUrl: string;
}

const PdfClientViewer = ({ fileUrl }: PdfClientViewerProps) => {
  // إنشاء نسخة من إضافة التنسيق الافتراضي (Toolbar, Sidebar, etc.)
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  return (
    <div className="h-full w-full">
      {/* Worker: ضروري لتشغيل محرك PDF.js بعيداً عن الخيط الرئيسي للمتصفح.
          نستخدم نسخة محددة (3.11.174) لضمان التوافق مع المكتبة.
      */}
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
        <Viewer
          fileUrl={fileUrl}
          plugins={[defaultLayoutPluginInstance]}
          // يمكنك تغيير الثيم إلى dark إذا أردت مستقبلاً
          theme="light"
        />
      </Worker>
    </div>
  );
};

export default PdfClientViewer;