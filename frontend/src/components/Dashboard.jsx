import { Brain, Code2, FlaskConical, Package } from "lucide-react";

const agents = [
  {
    icon: Brain,
    name: "Planner AI",
    status: "Ready",
    color: "bg-green-500",
  },
  {
    icon: Code2,
    name: "Builder AI",
    status: "Waiting",
    color: "bg-yellow-500",
  },
  {
    icon: FlaskConical,
    name: "QA AI",
    status: "Idle",
    color: "bg-blue-500",
  },
  {
    icon: Package,
    name: "Deploy AI",
    status: "Offline",
    color: "bg-red-500",
  },
];

export default function Dashboard() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-black mb-12">
        AI Agents
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {agents.map((agent) => (
          <div
            key={agent.name}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
          >
            <agent.icon className="text-blue-400 mb-5" size={34} />

            <h3 className="text-2xl font-bold">
              {agent.name}
            </h3>

            <div className="flex items-center gap-3 mt-5">
              <div className={`w-3 h-3 rounded-full ${agent.color}`}></div>

              <span className="text-slate-300">
                {agent.status}
              </span>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}