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
  '/api/webhook(.*)',      // المسارات الخلفية لـ Clerk و Stripe
  '/api/uploadthing(.*)',   // مسار رفع الملفات
  '/coming-soon'
]);

export default clerkMiddleware(async (auth, request) => {
  
  // 🛑 المفتاح السحري: وضع الصيانة (يعمل فقط على alwajeb.net)
  // إذا كان الموقع على السيرفر الحي، والزائر ليس في صفحة "قريباً"، قم بتحويله إليها فوراً
  if (process.env.NODE_ENV === 'production' && request.nextUrl.pathname !== '/coming-soon') {
    const comingSoonUrl = new URL('/coming-soon', request.url);
    return NextResponse.redirect(comingSoonUrl);
  }

  // الكود الأصلي لحماية باقي المسارات (سيعمل طبيعياً على جهازك المحلي)
  if (!isPublicRoute(request)) {
    const { userId } = await auth(); 

    if (!userId) {
      const homeUrl = new URL('/', request.url);
      return NextResponse.redirect(homeUrl);
    }
  }
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};