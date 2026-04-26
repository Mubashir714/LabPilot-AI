import { generateExperiment } from "@/lib/ai";
import { parseExperiment } from "@/lib/parser";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  try {
    const raw = await generateExperiment(prompt);

    const parsed = parseExperiment(raw);

    return Response.json({
      success: true,
      data: parsed,
      raw,
    });
  } catch (err) {
    console.log(err);

    return Response.json({
      success: false,
      error: "Generation failed",
    });
  }
}