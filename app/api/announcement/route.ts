import { NextResponse } from "next/server";
import { getPKAnnouncementLive } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const announcement = await getPKAnnouncementLive();
  return NextResponse.json(
    { ok: true, announcement },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}
