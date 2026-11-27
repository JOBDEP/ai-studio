import { NextResponse } from "next/server";
import { findDeal } from "@/lib/deals";

// Every "Get deal" button goes through /go/<deal-id>, which redirects to the
// deal's affiliate link. This keeps links tidy, lets you change a tracking link
// in one place, and is where you could add your own click logging later.
export function GET(request: Request, { params }: { params: { id: string } }) {
  const deal = findDeal(params.id);
  const target = deal?.affiliateUrl ?? new URL("/", request.url).toString();
  const res = NextResponse.redirect(target, 302);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
