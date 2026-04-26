import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <p className="text-green-400 font-semibold mb-4 tracking-widest">
          AI FOR SCIENCE
        </p>

        <h1 className="text-6xl font-bold leading-tight">
          LabPilot AI
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Turn scientific hypotheses into runnable experiment plans in minutes.
        </p>

        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
          Literature novelty checks, protocols, budgets, materials, timelines,
          and scientist feedback loops — all in one platform.
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <Link href="/dashboard">
            <button className="px-6 py-3 bg-green-500 hover:bg-green-400 rounded-xl font-semibold text-black">
              Start Planning
            </button>
          </Link>

          <button className="px-6 py-3 border border-gray-700 rounded-xl">
            Live Demo
          </button>
        </div>
      </div>

      <div className="mt-20 grid md:grid-cols-3 gap-6 max-w-5xl w-full">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h3 className="font-semibold text-green-400">Novelty Check</h3>
          <p className="text-gray-400 mt-2">
            Detect if similar experiments already exist.
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h3 className="font-semibold text-green-400">Operational Plans</h3>
          <p className="text-gray-400 mt-2">
            Protocols, materials, budget, timeline, validation.
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h3 className="font-semibold text-green-400">Scientist Feedback</h3>
          <p className="text-gray-400 mt-2">
            Improve future plans with expert corrections.
          </p>
        </div>
      </div>
    </main>
  );
}