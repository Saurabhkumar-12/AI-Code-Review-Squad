import { FaReact, FaPython, FaNodeJs, FaDocker } from "react-icons/fa";

const items = [
  { icon: <FaReact size={34} />, title: "React", desc: "Frontend" },
  { icon: <FaPython size={34} />, title: "FastAPI", desc: "Backend" },
  { icon: <FaNodeJs size={34} />, title: "Node.js", desc: "Automation" },
  { icon: <FaDocker size={34} />, title: "Docker", desc: "Deployment" },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-black mb-14">
        Technology Stack
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl hover:border-blue-500 transition"
          >

            <div className="text-blue-400">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold mt-6">
              {item.title}
            </h3>

            <p className="text-slate-400 mt-2">
              {item.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}