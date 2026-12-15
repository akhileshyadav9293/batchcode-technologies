import {
  ArrowUpRight,
  Bot,
  CloudCog,
  Code2,
  LayoutTemplate,
  MonitorSmartphone,
  PenTool,
  ServerCog,
  ShoppingBag,
  Smartphone,
  Users,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { services } from "@/data/siteData";
import Button from "@/components/ui/Button";

const icons = {
  "website-development": MonitorSmartphone,
  "ecommerce-development": ShoppingBag,
  "landing-page-development": LayoutTemplate,
  "custom-web-application-development": Code2,
  "ui-ux-frontend-development": PenTool,
  "white-label-development": Users,
  "app-development": Smartphone,
  "saas-software-development": CloudCog,
  "ai-automation-solutions": Bot,
  "api-backend-development": ServerCog,
};

function enquiryHref(service) {
  return `/contact?service=${encodeURIComponent(service.formValue)}`;
}

function CompactServiceCard({ service }) {
  const Icon = icons[service.slug] || MonitorSmartphone;

  return (
    <article id={service.slug} className="service-card group">
      <div className="flex items-start justify-between">
        <div className="icon-box">
          <Icon size={23} />
        </div>
        <span className="font-display text-sm font-semibold text-slate-600">
          {service.number}
        </span>
      </div>
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
        {service.tag}
      </p>
      <h3 className="mt-2 font-display text-2xl font-bold text-white">
        {service.title}
      </h3>
      <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
        {service.description}
      </p>
      <a
        href={enquiryHref(service)}
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-sky-300"
      >
        Discuss this service <ArrowUpRight size={16} />
      </a>
    </article>
  );
}

function DetailedServiceCard({ service, headingLevel = 3 }) {
  const Icon = icons[service.slug] || MonitorSmartphone;
  const TitleTag = headingLevel === 2 ? "h2" : "h3";

  return (
    <article
      id={service.slug}
      className="service-card service-card-detailed group flex h-full flex-col"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="icon-box service-card-icon">
            <Icon size={22} />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
            {service.tag}
          </p>
        </div>
        <span className="service-card-index">{service.number}</span>
      </div>
      <TitleTag className="mt-6 font-display text-[1.7rem] font-bold leading-tight text-white">
        {service.title}
      </TitleTag>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        {service.description}
      </p>

      <div className="service-card-panel mb-6 mt-6">
        <p className="service-card-label">Key deliverables</p>
        <ul className="mt-3 space-y-2.5">
          {service.deliverables.map((item) => (
            <li
              className="flex gap-2.5 text-sm leading-6 text-slate-200"
              key={item}
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto border-t border-white/10 pt-5">
        <Button href={enquiryHref(service)} className="service-card-cta w-full">
          Enquire about {service.title} <ArrowUpRight size={16} />
        </Button>
      </div>
    </article>
  );
}

export default function Services({
  detailed = false,
  showHeading = true,
}) {
  return (
    <section id="services" className="section-padding">
      <div className="container-shell">
        {showHeading ? (
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Digital solutions built around your next big move."
            description="The right digital foundation helps your business look credible, reach more people and work smarter."
          />
        ) : null}
        <div
          className={`grid gap-4 ${
            detailed ? "md:grid-cols-2" : "md:grid-cols-3"
          } ${showHeading ? "mt-14" : ""}`}
        >
          {services.map((service) =>
            detailed ? (
              <DetailedServiceCard
                key={service.slug}
                service={service}
                headingLevel={showHeading ? 3 : 2}
              />
            ) : (
              <CompactServiceCard key={service.slug} service={service} />
            ),
          )}
        </div>
        {!detailed ? (
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/services" variant="secondary">
              Explore all services <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
            <Button href="/pricing" variant="secondary">
              View starting packages <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
