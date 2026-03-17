import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
// import logger from "@/lib/logger"

// In routes ko define karein jo login ke bina accessible honge
const isPublicRoute = createRouteMatcher(['/', '/sign-in(.*)', '/sign-up(.*)']);

export default clerkMiddleware(async (auth, request) => {
  // const { userId } = await auth();
  // if (userId) {
  //   logger.info({
  //     message: "User Accessed Protected Route",
  //     userId: userId,
  //     path: request.nextUrl.pathname
  //   });
  // }

  if (!isPublicRoute(request)) {
    await auth.protect(); // Baki saare routes ke liye login mandatory hai
  }
});

export const config = {
  matcher: [
    // Next.js ke internal files aur static assets ko ignore karne ke liye
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Humesha API routes par chale
    '/(api|trpc)(.*)',
  ],
};