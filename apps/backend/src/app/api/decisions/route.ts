import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { DecisionModel } from "@/models/decision.model";
import { connectDB } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(_req: NextRequest): Promise<NextResponse> {
  if (process.env.NODE_ENV === "production") {
    const key = process.env.INTELLIGATE_ADMIN_KEY;
    if (!key || _req.headers.get("x-intelligate-admin-key") !== key) {
      return NextResponse.json({ error: "Admin key required" }, { status: 403 });
    }
  }
  // Consume parameter to satisfy type requirements
  void _req;
  try {
    await connectDB();

    const decisions = await DecisionModel.find()
      .sort({ timestamp: -1 })
      .limit(20)
      .lean();

    return NextResponse.json(
      { success: true, data: decisions },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("🔥 Decisions API Error:", err);
    return NextResponse.json(
      { success: false, error: { message: "Failed to fetch decisions", code: 500 } },
      { status: 500 }
    );
  }
}