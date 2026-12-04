import { NextResponse, type NextRequest } from "next/server";

import { isSuiteSlug } from "@/lib/suite-slugs";

/**
 * Unknown suite URLs are answered with a genuine 404. With Cache Components,
 * a `notFound()` inside a streamed page can only render the 404 UI (status
 * 200); rewriting to an unmatched path serves the static not-found page with
 * the correct status code instead.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!isSuiteSlug(slug)) {
    return NextResponse.rewrite(new URL("/_suite-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/suites/:slug",
};
