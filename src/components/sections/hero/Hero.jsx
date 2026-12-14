import { ArrowDown, ArrowUpRight, CheckCircle2, Code2, Layers3 } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteData } from "@/data/siteData";

export default function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden pb-24 pt-36 sm:pt-44 lg:pb-32 lg:pt-48">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container-shell relative z-10 grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-4 py-2 text-xs font-semibold tracking-wide text-sky-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            WEB & SOFTWARE ENGINEERING FOR GROWING BUSINESSES
          </div>
          <h1 className="mt-8 max-w-3xl font-display text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">
            Ideas into
            <span className="gradient-text block">digital products.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            BatchCode Technologies designs and builds fast websites, online stores and custom software that help businesses work smarter and grow.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="primary">
              Start a project <ArrowUpRight size={18} />
            </Button>
            <Button href="/work" variant="secondary">
              Explore our work <ArrowDown size={17} />
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            {["Modern web engineering", "Reliable development", "Built to scale"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-sky-400" /> {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative rounded-[28px] border border-white/10 bg-brand-panel/90 p-3 shadow-2xl shadow-blue-950/50">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-3 pb-4 pt-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="rounded-md border border-white/10 bg-white/[0.04] px-12 py-1.5 text-[9px] text-slate-500">
                {siteData.brand}.com
              </div>
              <span className="text-xs text-slate-500">•••</span>
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-[1fr_130px] sm:p-6">
              <div className="flex min-h-[270px] flex-col justify-between rounded-2xl bg-gradient-to-br from-brand-panel via-brand-surface to-brand-header p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
                  <span className="brand-mark !h-7 !w-7 !rounded-lg !text-sm" aria-hidden="true">B</span>
                  BATCHCODE
                </div>
                <div>
                  <p className="font-display text-3xl font-bold leading-tight text-white">
                    Build what moves business forward.
                  </p>
                  <p className="mt-3 max-w-[230px] text-xs leading-5 text-blue-100/65">
                    Thoughtful software, built around your goals.
                  </p>
                  <span className="mt-5 inline-flex rounded-full bg-sky-300 px-4 py-2 text-[10px] font-bold text-slate-950">
                    Discover more ↗
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                <div className="flex min-h-[125px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <Code2 className="text-sky-300" size={22} />
                  <div>
                    <p className="font-display text-xl font-bold text-white">Clean</p>
                    <p className="text-[10px] text-slate-500">Development</p>
                  </div>
                </div>
                <div className="flex min-h-[125px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <Layers3 className="text-violet-300" size={22} />
                  <div>
                    <p className="font-display text-xl font-bold text-white">Smart</p>
                    <p className="text-[10px] text-slate-500">Experiences</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-4">
              <span className="text-[10px] text-slate-500">DESIGNED TO MAKE AN IMPACT</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-300">
                <Code2 size={12} /> Engineered for impact
              </span>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/10 bg-brand-panel p-4 shadow-xl sm:block">
            <p className="text-[10px] text-slate-500">OUR APPROACH</p>
            <p className="mt-1 font-display text-sm font-bold text-white">Plan. Engineer. Launch.</p>
          </div>
          <div className="code-orbit" aria-hidden="true">
            <span className="code-orbit-ring" />
            <span className="code-orbit-node code-orbit-node-one" />
            <span className="code-orbit-node code-orbit-node-two" />
            <span className="code-orbit-node code-orbit-node-three" />
            <Code2 className="code-orbit-mark" size={18} />
          </div>
        </div>
      </div>
    </section>
  );
}
