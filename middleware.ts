import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// 1. تحديد المسارات العامة التي لا تتطلب تسجيل دخول
const isPublicRoute = createRouteMatcher([
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/uploadthing",
  "/api/webhook", // أضف هذا إذا كنت ستستخدم الـ Webhooks لاحقاً
]);

// export default clerkMiddleware(async (auth, request) => {
//   // 2. إذا كان المسار غير عام، اطلب الحماية
//   if (!isPublicRoute(request)) {
//     await auth.protect();
//   }
// });

// export const config = {
//   matcher: [
//     // 3. هذا الـ Matcher يضمن استثناء ملفات الـ Static وصور الموقع من الفحص لزيادة السرعة
//     '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
//     '/(api|trpc)(.*)',
//   ],
// };


export default clerkMiddleware(async (auth, request) => {
  // اترك هذا القسم فارغاً أو احذف auth.protect()
  // بهذه الطريقة لن يتم حماية أي مسار حالياً
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};