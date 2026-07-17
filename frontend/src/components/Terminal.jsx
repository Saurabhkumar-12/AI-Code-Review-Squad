const logs = [
  "✔ Planner AI initialized",
  "✔ Understanding project requirements",
  "✔ Designing application architecture",
  "✔ Generating React frontend",
  "✔ Creating FastAPI backend",
  "✔ Building REST APIs",
  "✔ Configuring database",
  "✔ Running unit tests",
  "✔ Packaging project",
  "🚀 Project generated successfully",
];

export default function Terminal() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20">

      <h2 className="text-5xl font-black mb-10">
        Live Generation
      </h2>

      <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

        <div className="bg-[#111827] px-5 py-3 flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>

        <div className="bg-black p-8 font-mono text-green-400 space-y-3">

          {logs.map((log) => (
            <p key={log}>{log}</p>
          ))}

        </div>

      </div>

    </section>
  );
}