import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/apiGuard";

export async function POST(req: Request) {
  const limited = checkRateLimit(req, "gemini_ai", 25, 60_000);
  if (limited) return limited;

  try {
    const body = await req.json();
    const prompt = String(body.prompt || "").trim();
    const taskType = String(body.taskType || "studio_assist");

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured." },
        { status: 500 }
      );
    }

    const systemPrefix =
      taskType === "script_punchup"
        ? "You are an acclaimed Indian cinema dialogue doctor. Enhance subtext, rhythm, and emotional impact concisely:\n\n"
        : taskType === "regional_dub"
        ? "You are a pan-Indian film localization director. Translate and adapt this dialogue naturally with lip-sync cadence:\n\n"
        : "You are an AI Studio Producer for Rangmanch Cinema Suite. Provide a concise, actionable response:\n\n";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrefix}${prompt}` }] }],
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "Gemini API request failed." },
        { status: response.status }
      );
    }

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response generated.";

    return NextResponse.json({
      ok: true,
      model: "gemini-2.5-flash",
      text,
    });
  } catch {
    return NextResponse.json({ error: "Gemini AI call failed." }, { status: 500 });
  }
}
