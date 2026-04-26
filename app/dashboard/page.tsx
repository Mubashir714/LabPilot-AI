"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (!data.success) {
        alert("Generation failed");
        setLoading(false);
        return;
      }

      setResult(data.data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text">
            LabPilot AI
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            Autonomous Research Copilot for Scientists
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-10">

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <p className="text-gray-400 text-sm">Avg Plan Time</p>
            <h2 className="text-3xl font-bold mt-2">12s</h2>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <p className="text-gray-400 text-sm">Cost Reduction</p>
            <h2 className="text-3xl font-bold mt-2">41%</h2>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <p className="text-gray-400 text-sm">Confidence</p>
            <h2 className="text-3xl font-bold mt-2">87%</h2>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <p className="text-gray-400 text-sm">Experiments Generated</p>
            <h2 className="text-3xl font-bold mt-2">2.1K+</h2>
          </div>

        </div>

        {/* Prompt Box */}
        <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 shadow-xl">

          <label className="text-gray-400 text-sm">
            Enter Scientific Hypothesis
          </label>

          <textarea
            rows={5}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Can algae-based polymers replace plastic packaging?"
            className="w-full mt-4 bg-black border border-zinc-700 rounded-2xl p-5 text-white outline-none"
          />

          <button
            onClick={handleGenerate}
            className="mt-5 px-8 py-4 bg-green-400 hover:bg-green-300 text-black rounded-2xl font-bold text-lg transition"
          >
            {loading ? "Generating..." : "Generate Research Plan"}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="mt-12 grid md:grid-cols-3 gap-6">

            {/* Novelty */}
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <h2 className="text-green-400 text-xl font-bold">
                Novelty Analysis
              </h2>

              <p className="mt-4 text-gray-300">
                {result.novelty || "Moderate novelty with optimization potential"}
              </p>

              <div className="mt-5 h-3 bg-zinc-700 rounded-full">
                <div className="w-3/4 h-3 bg-green-400 rounded-full"></div>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Innovation Score: 78%
              </p>
            </div>

            {/* Protocol */}
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <h2 className="text-green-400 text-xl font-bold">
                Experiment Protocol
              </h2>

              <ul className="mt-4 text-gray-300 space-y-3">
                {(result.protocol || []).map((step: string, i: number) => (
                  <li key={i}>• {step}</li>
                ))}
              </ul>
            </div>

            {/* Budget */}
            <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
              <h2 className="text-green-400 text-xl font-bold">
                Budget & Timeline
              </h2>

              <p className="mt-4 text-4xl font-bold">
                ${result.budget || 1200}
              </p>

              <p className="mt-3 text-gray-400">
                {result.timeline || "2–4 weeks"}
              </p>

              <p className="mt-4 text-sm text-green-400">
                Optimized cost saving: 41%
              </p>
            </div>

          </div>
        )}

        {/* Review Loop */}
        <div className="mt-12 bg-zinc-900 rounded-3xl p-8 border border-zinc-800">

          <h2 className="text-green-400 text-2xl font-bold">
            Scientist Feedback Loop
          </h2>

          <textarea
            rows={4}
            placeholder="Leave expert corrections or notes..."
            className="w-full mt-5 bg-black border border-zinc-700 rounded-2xl p-4"
          />

          <button className="mt-5 px-6 py-3 bg-white text-black rounded-2xl font-semibold">
            Save Feedback
          </button>
        </div>

      </div>
    </main>
  );
}