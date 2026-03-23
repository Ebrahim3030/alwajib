import { db } from "@/lib/db";
import { redirect } from "next/navigation";
// استيراد المكون الوسيط كـ Client Component عادي
import { PdfViewerWrapper } from "@/components/pdf-viewer-wrapper";

interface CourseViewPageProps {
params: Promise<{ courseId: string }>;
}

const CourseViewPage = async ({ params }: CourseViewPageProps) => {
  const course = await db.course.findUnique({
    where: { id: (await params).courseId, isPublished: true },
  });

  if (!course || !course.pdfUrl) {
    return redirect("/");
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="h-[80px] border-b flex items-center px-6 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-slate-800">{course.title}</h1>
      </div>
      <div className="flex-1 overflow-hidden">
        {/* نمرر الرابط للمكون الوسيط */}
        <PdfViewerWrapper url={course.pdfUrl} />
      </div>
    </div>
  );
};

export default CourseViewPage;