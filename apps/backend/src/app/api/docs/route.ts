import { NextRequest, NextResponse } from "next/server";
import { swaggerSpec } from "@/lib/swagger";

export async function GET(req: NextRequest) {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, "");
  const proto = req.headers.get("x-forwarded-proto") || req.nextUrl.protocol.replace(/:$/, "");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const serverUrl = configuredUrl || (host ? `${proto}://${host}` : req.nextUrl.origin);

  return NextResponse.json({
    ...swaggerSpec,
    servers: [
      {
        url: serverUrl,
        description: "Current Server",
      },
    ],
  });
}