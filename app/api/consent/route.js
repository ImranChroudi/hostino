import { cookies } from "next/headers";

export async function POST() {
  // Save a consent cookie valid for 1 year
  cookies().set("cookieConsent", "true", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
  });

  return Response.json({ message: "Cookie consent saved ✅" });
}
