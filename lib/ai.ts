export async function generateExperiment(prompt: string) {
  const res = await fetch(
    "https://api-inference.huggingface.co/models/google/flan-t5-base",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: `
You are a senior CRO scientist.

Return structured experiment plan in this EXACT format:

NOVELTY:
...

PROTOCOL:
1. step
2. step

MATERIALS:
- item
- item

BUDGET:
number only

TIMELINE:
...

VALIDATION:
...

RISKS:
- ...
        `,
      }),
    }
  );

  const text = await res.text();

  return text;
}