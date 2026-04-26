export function parseExperiment(text: string) {
  const getSection = (label: string) => {
    const regex = new RegExp(`${label}:([\\s\\S]*?)(\\n[A-Z]+:|$)`, "i");
    const match = text.match(regex);
    return match?.[1]?.trim() || "";
  };

  const toList = (block: string) =>
    block
      .split("\n")
      .map((l) => l.replace(/[-•1-9.]/g, "").trim())
      .filter(Boolean);

  return {
    novelty: getSection("NOVELTY"),
    protocol: toList(getSection("PROTOCOL")),
    materials: toList(getSection("MATERIALS")),
    budget: getSection("BUDGET").replace(/[^\d]/g, "") || "0",
    timeline: getSection("TIMELINE"),
    validation: getSection("VALIDATION"),
    risks: toList(getSection("RISKS")),
  };
}