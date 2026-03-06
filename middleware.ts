// import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// const publicRoutes = ['/api/webhook']
// const isPublicRoute = createRouteMatcher(publicRoutes)

// const protectedRoutes = ['/', '/(api|trpc)']
// const isProtectedRoute = createRouteMatcher(protectedRoutes)

// export default clerkMiddleware(async (auth, req) => {
//   if (!isPublicRoute(req) && isProtectedRoute(req)) {
//     await auth.protect()
//   }
// })

// export const config = {
//   matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
// }




// import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// // 1. تحديد كافة المسارات التي يجب أن تكون عامة بدقة
// const isPublicRoute = createRouteMatcher([
//   '/',
//   '/search(.*)',
//   '/courses/(.*)', // هذا السطر ضروري جداً لفتح الفصول للزوار
//   '/sign-in(.*)',
//   '/sign-up(.*)',
//   '/api/webhook',
//   '/api/uploadthing'
// ]);

// export default clerkMiddleware(async (auth, req) => {
//   // 2. إذا كان المسار عاماً، لا تفعل شيئاً واتركه يمر
//   if (isPublicRoute(req)) {
//     return; 
//   }

//   // 3. إذا لم يكن عاماً، اطلب الحماية
//   await auth.protect();
// });

// export const config = {
//   // هذا الـ Matcher يضمن استثناء ملفات الـ Static والـ Next internals من الفحص
//   matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
// };

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isPublicRoute = createRouteMatcher(['/(.*)']); // فتح كل المسارات مؤقتاً للتجربة

export default clerkMiddleware(async (auth, req) => {
  // لا توجد حماية هنا، سنترك كل شيء يمر
  return; 
});

export const config = {
  matcher: ['/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)', '/(api|trpc)(.*)'],
};