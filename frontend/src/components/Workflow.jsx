import { Brain, Code2, FlaskConical, Package } from "lucide-react";

const agents = [
  {
    icon: Brain,
    title: "Planner AI",
    status: "Analyzing requirements",
    progress: "95%",
  },
  {
    icon: Code2,
    title: "Builder AI",
    status: "Generating application",
    progress: "72%",
  },
  {
    icon: FlaskConical,
    title: "QA AI",
    status: "Running tests",
    progress: "45%",
  },
  {
    icon: Package,
    title: "Deploy AI",
    status: "Preparing project",
    progress: "10%",
  },
];
export default function Workflow() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="mb-16">

        <p className="text-blue-400 uppercase tracking-widest">
          AI Workflow
        </p>

        <h2 className="text-5xl font-black mt-4">
          Autonomous Multi-Agent Pipeline
        </h2>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {agents.map((agent) => (

          <div
            key={agent.title}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-blue-500 transition"
          >

            <h3 className="text-2xl font-bold">

              {agent.title}

            </h3>

            <p className="mt-5 text-slate-400">

              {agent.status}

            </p>

            <div className="mt-8 h-3 rounded-full bg-slate-800">

              <div
                style={{ width: agent.progress }}
                className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
              />

            </div>

            <p className="mt-3 text-right text-blue-400">

              {agent.progress}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
}
