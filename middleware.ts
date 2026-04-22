import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// 1. تحديد المسارات المسموح للزوار الدخول إليها بدون حساب
const isPublicRoute = createRouteMatcher([
  '/',                     // الصفحة الرئيسية
  '/search',               // صفحة البحث
  '/courses/(.*)',         // أي صفحة داخل الكورسات (استعراض، دروس)
  '/api/webhook',          // يجب أن يكون مفتوحاً لكي يستقبل تحديثات Clerk و Stripe
  '/api/uploadthing'       // نحميه من الداخل وليس من هنا
]);

export default clerkMiddleware(async(auth, request) => {
  // إذا لم يكن المسار عاماً، قم بحمايته (اجبره على الدخول)
  if (!isPublicRoute(request)) {
     await auth.protect();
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