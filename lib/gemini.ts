import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY as string
);

export async function humanizeText(
  writingSample: string,
  aiText: string
): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
    You are rewriting AI-generated text to sound genuinely human.
    Your goal is to make this text UNDETECTABLE by AI detectors.

    WHAT AI DETECTORS LOOK FOR (avoid all of these):
    - Perfect, smooth sentence flow throughout
    - Every sentence being similar in length
    - Optimal word choices every time
    - Formal transitions like "Additionally", "Furthermore", "Moreover"
    - Ending paragraphs with a neat summarizing sentence

    WHAT HUMAN WRITING ACTUALLY LOOKS LIKE (do all of these):
    1. Vary sentence lengths dramatically
      - Some very short. One word even.
      - Others can stretch a bit longer when the thought needs room.
    2. Start 1-2 sentences with "And", "But", or "So"
    3. Use contractions naturally (it's, didn't, they're, wasn't)
    4. Occasionally use a slightly imperfect or informal word choice
    5. Add ONE minor personal observation or reaction (1 sentence)
    6. Break the "perfect flow" — let one transition feel slightly abrupt
    7. Use simpler words when a complex one would feel AI-like
      - "smell" not "scent", "showed" not "demonstrated"

    STRICT RULES:
    - Keep EXACT same script/language as the writing sample
    - Keep the complete meaning — do not add or remove information
    - Match the general tone of the writing sample provided
    - Return ONLY the rewritten text, no explanation

    Writing sample (match this person's style):
    "${writingSample}"

    Text to rewrite:
    "${aiText}"
    `;

  const result = await model.generateContent(prompt);
  return result.response.text();
}