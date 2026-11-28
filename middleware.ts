import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server"; // 🔴 سطر جديد: استيراد أداة التوجيه الخاصة بـ Next.js

const isPublicRoute = createRouteMatcher([
  '/',                     // الصفحة الرئيسية
  // '/sign-in(.*)',       // معطلة لأنك لا تستخدمها حالياً
  // '/sign-up(.*)',       // معطلة لأنك لا تستخدمها حالياً
  '/search',               // صفحة البحث
  '/first-term(.*)',       // المجلد الديناميكي [term] وما بداخله
  '/second-term(.*)',      // المجلد الديناميكي [term] وما بداخله
  '/courses(.*)',          // استعراض تفاصيل الكورسات
  '/api/webhook(.*)',      // المسارات الخلفية لـ Clerk و Stripe (يشمل /api/webhook/clerk)
  '/api/uploadthing(.*)',// مسار رفع الملفات
  '/about',
  // '/api/courses(.*)'
]);

export default clerkMiddleware(async(auth, request) => {
  // إذا كان المسار محمي (غير موجود في القائمة أعلاه)
  if (!isPublicRoute(request)) {
    const { userId } = await auth(); // نفحص إذا كان هناك مستخدم مسجل بالفعل

    // إذا لم يكن هناك مستخدم، نوجهه فوراً للصفحة الرئيسية
    if (!userId) {
      const homeUrl = new URL('/', request.url);
      return NextResponse.redirect(homeUrl);
    }
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};