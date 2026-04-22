import { auth } from "@clerk/nextjs/server";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { isTeacher } from "@/lib/teacher"; // 👈 استدعاء حارس البوابة

const f = createUploadthing();

// دالة التحقق من الهوية (حارس المستودع)
const handleAuth = async () => {
  // 1. جلب الهوية الحقيقية بدلاً من النص الثابت
  const { userId } = await auth();

  // 2. حماية صارمة 🛑: يجب أن يكون مسجلاً الدخول + يجب أن يكون حساب "معلم"
  if (!userId || !isTeacher(userId)) {
    throw new Error("Unauthorized");
  }

  // إذا اجتاز الاختبار، نسمح له بالرفع ونمرر الـ userId
  return { userId };
};

export const ourFileRouter = {
  // لرفع صور الكورسات
  courseImage: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),
    
  // لرفع مرفقات الكورس (ملفات متنوعة)
  courseAttachment: f(['text', 'image', 'video', 'audio', 'pdf'])
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),
    
  // لرفع فيديوهات الفصول
  chapterVideo: f({ video: { maxFileCount: 1, maxFileSize: '512GB' } })
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),

  // --- المسار الجديد لملفات التصنيفات (واجباتي) ---
  categoryFile: f({ pdf: { maxFileSize: "8MB", maxFileCount: 1 } })
    .middleware(() => handleAuth())
    .onUploadComplete(({ metadata, file }) => {
      console.log("Upload complete for userId:", metadata.userId);
      console.log("File URL:", file.url);
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;