import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Workflow,
} from "lucide-react";
import Button from "@/components/ui/Button";
import FestivalManager from "@/components/FestivalManager";

export default function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden pb-24 pt-36 sm:pt-44 lg:pb-32 lg:pt-48">
      <FestivalManager location="hero" />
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

        <div className="hero-tech-scene" role="img" aria-label="AI, software engineering, cloud, and automation technology illustration">
          <div className="hero-tech-glow" />
          <div className="hero-tech-grid" />
          <svg className="hero-tech-connectors" viewBox="0 0 560 500" fill="none" aria-hidden="true">
            <path d="M145 145 252 211 398 116M252 211l145 119M112 353l140-142 204 178" />
            <circle cx="145" cy="145" r="4" />
            <circle cx="398" cy="116" r="4" />
            <circle cx="112" cy="353" r="4" />
            <circle cx="397" cy="330" r="4" />
          </svg>

          <div className="hero-tech-orbit hero-tech-orbit-outer" />
          <div className="hero-tech-orbit hero-tech-orbit-inner" />
          <div className="hero-ai-core">
            <div className="hero-ai-core-halo" />
            <div className="hero-ai-core-icon">
              <BrainCircuit size={42} strokeWidth={1.5} />
            </div>
            <span className="hero-ai-core-label">AI CORE</span>
            <span className="hero-ai-core-node hero-ai-node-one" />
            <span className="hero-ai-core-node hero-ai-node-two" />
            <span className="hero-ai-core-node hero-ai-node-three" />
            <span className="hero-ai-core-node hero-ai-node-four" />
          </div>

          <div className="hero-tech-card hero-code-card">
            <div className="hero-code-topbar">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <span>app.tsx</span>
              <Code2 size={13} />
            </div>
            <div className="hero-code-content">
              <span><i>01</i><b>const</b> product = <em>createApp</em>();</span>
              <span><i>02</i>await product.<em>connect</em>(ai);</span>
              <span><i>03</i><b>return</b> &lt;Future /&gt;;</span>
            </div>
            <div className="hero-code-status"><span /> Build successful <span>98ms</span></div>
          </div>

          <div className="hero-tech-card hero-cloud-card">
            <span className="hero-tech-icon hero-cloud-icon"><Cloud size={19} /></span>
            <span className="hero-card-copy"><b>Cloud systems</b><small>Connected &amp; scalable</small></span>
            <span className="hero-cloud-pulse" />
          </div>

          <div className="hero-tech-card hero-workflow-card">
            <span className="hero-tech-icon hero-workflow-icon"><Workflow size={19} /></span>
            <span className="hero-card-copy"><b>AI workflow</b><small>3 tasks automated</small></span>
            <span className="hero-workflow-check">✓</span>
          </div>

          <div className="hero-tech-card hero-dashboard-card">
            <div className="hero-dashboard-heading">
              <span className="hero-tech-icon hero-dashboard-icon"><Activity size={16} /></span>
              <span><b>Live insights</b><small>System overview</small></span>
              <span className="hero-dashboard-live"><i /> LIVE</span>
            </div>
            <div className="hero-dashboard-chart">
              <span /><span /><span /><span /><span /><span /><span />
            </div>
            <div className="hero-dashboard-footer">
              <span><Database size={12} /> Data synced</span>
              <b>+24.8%</b>
            </div>
          </div>

          <div className="hero-tech-label">
            <span className="hero-tech-label-mark"><Code2 size={14} /></span>
            <span><b>Built for what’s next</b><small>AI · Software · Automation</small></span>
          </div>
        </div>
      </div>
    </section>
  );
}
