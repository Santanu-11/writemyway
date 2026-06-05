
import { humanizeText } from "@/lib/gemini";
import { minuteLimiter, dayLimiter } from "@/lib/ratelimit";
import { NextRequest, NextResponse } from "next/server";

interface HumanizeRequest {
  writingSample: string;
  aiText: string;
}

// Get real IP from request
function getIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded
    ? forwarded.split(",")[0].trim()
    : "127.0.0.1";
  return ip;
}

export async function POST(
  request: NextRequest
): Promise<NextResponse> {
  try {
    const ip = getIP(request);

    // Check minute limit first
    const minuteResult = await minuteLimiter.limit(ip);
    if (!minuteResult.success) {
      return NextResponse.json(
        {
          error: "Slow down! You're sending too many requests. Wait a moment.",
          retryAfter: minuteResult.reset,
        },
        { status: 429 }
      );
    }

    // Check daily limit
    const dayResult = await dayLimiter.limit(ip);
    if (!dayResult.success) {
      return NextResponse.json(
        {
          error: `Daily limit reached (20 rewrites/day). 
          Resets at midnight.`,
          retryAfter: dayResult.reset,
        },
        { status: 429 }
      );
    }

    const body: HumanizeRequest = await request.json();
    const { writingSample, aiText } = body;

    if (!aiText || aiText.length < 50) {
      return NextResponse.json(
        { error: "Text too short — minimum 50 characters." },
        { status: 400 }
      );
    }

    const result = await humanizeText(writingSample, aiText);

    // Send remaining limits back so UI can show them
    return NextResponse.json({
      result,
      remaining: {
        minute: minuteResult.remaining,
        day: dayResult.remaining,
      },
    });
  } catch (err: any) {
    console.error("API error:", err?.message);

    if (
      err?.message?.includes("429") ||
      err?.message?.includes("quota")
    ) {
      return NextResponse.json(
        { error: "AI service is busy. Try again in a moment." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: "Something went wrong. Try again." },
      { status: 500 }
    );
  }
}