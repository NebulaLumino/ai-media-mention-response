import { NextRequest, NextResponse } from "next/server";
import { generateMediaResponse } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { articleSummary, companyPosition, sentiment, responseGoal } = await req.json();
    if (!articleSummary) return NextResponse.json({ error: "Article summary is required." }, { status: 400 });
    const result = await generateMediaResponse({
      articleSummary, companyPosition: companyPosition || "Not specified",
      sentiment: sentiment || "Neutral", responseGoal: responseGoal || "Clarify",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
