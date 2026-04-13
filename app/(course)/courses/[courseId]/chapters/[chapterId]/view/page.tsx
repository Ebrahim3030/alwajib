import { db } from "@/lib/db";
import { redirect } from "next/navigation";
// استيراد المكون الوسيط كـ Client Component عادي
import { PdfViewerWrapper } from "@/components/pdf-viewer-wrapper";

interface ChapterViewPageProps {
  params: Promise<{ 
    courseId: string;
    chapterId: string;
  }>;
}

const ChapterViewPage = async ({ params }: ChapterViewPageProps) => {
  // Resolve the params promise (Next.js 15+ standard)
  const resolvedParams = await params;

  // Fetch the specific chapter
  const chapter = await db.chapter.findUnique({
    where: { 
      id: resolvedParams.chapterId,
      courseId: resolvedParams.courseId,
      // isPublished: true // Uncomment if you only want published chapters viewable
    },
  });

  // If chapter doesn't exist or has no PDF, send them back to the course page
  if (!chapter || !chapter.pdfUrl) {
    return redirect(`/courses/${resolvedParams.courseId}`);
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="h-[80px] border-b flex items-center px-6 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-slate-800">{chapter.title}</h1>
      </div>
      <div className="flex-1 overflow-hidden">
        {/* نمرر الرابط للمكون الوسيط */}
        <PdfViewerWrapper url={chapter.pdfUrl} />
      </div>
    </div>
  );
};

export default ChapterViewPage;