import { Sparkles } from "lucide-react";

export default function PromptBox() {
  return (
    <section className="relative -mt-12 z-20">
      <div className="max-w-5xl mx-auto px-6">

        <div className="rounded-3xl border border-white/10 bg-[#0b1220]/90 backdrop-blur-xl shadow-2xl">

          <div className="border-b border-white/10 px-6 py-4 flex items-center gap-3">
            <Sparkles className="text-blue-400" size={20} />

            <span className="text-slate-300 font-medium">
              Describe your project
            </span>
          </div>

          <div className="p-6">

            <textarea
              rows="7"
              placeholder="Example:
Build an AI CRM with authentication, dashboard, analytics, Stripe payments and email notifications..."
              className="w-full bg-transparent outline-none resize-none text-lg text-white placeholder:text-slate-500"
            />

            <div className="mt-6 flex justify-between items-center">

              <div className="text-slate-500 text-sm">
                Supports React • Next.js • Python • FastAPI • Node
              </div>

              <button className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 font-semibold hover:scale-105 transition">

                ⚡ Generate Project

              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}