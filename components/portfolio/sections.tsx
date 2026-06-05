"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import type {
  BlogPost,
  DeliveryStep,
  Faq,
  Metric,
  PricingPlan,
  Project,
  Service,
  Technology,
  Testimonial,
  TimelineItem,
} from "@/data/portfolio";
import { contact, heroProofs, launchChecklist } from "@/data/portfolio";
import { AnimatedCounter } from "./animated-counter";
import { Icon } from "./icons";
import { CheckListItem, Pill, SectionHeader, fadeUp } from "./ui";

export function HeroSection({ stats }: { stats: Metric[] }) {
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-16 pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pt-28">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }}>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-800 dark:border-cyan-300/20 dark:bg-cyan-300/10 dark:text-cyan-200">
          <span className="size-2 rounded-full bg-emerald-500" />
          Available for cloud roles and consulting
        </div>
        <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
          Production-grade cloud, Linux, and DevOps execution for teams that need reliability.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Raj Soni helps businesses deploy, migrate, optimize, and maintain servers and applications with the calm operational discipline of an infrastructure engineer and the clarity of a consultant.
        </p>
        <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
          {heroProofs.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -3 }}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
            >
              <Icon name={item.icon} className="text-cyan-600 dark:text-cyan-300" />
              {item.label}
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-900/15 transition hover:-translate-y-0.5 hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:bg-cyan-300 dark:text-slate-950"
          >
            Book a Consultation <FiArrowRight aria-hidden="true" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/35"
          >
            View Case Studies
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15 }}
        className="relative"
      >
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/30">
          <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-200">Ops Console</p>
                <h2 className="mt-1 text-xl font-semibold">Launch Readiness</h2>
              </div>
              <Icon name="shield" className="text-2xl text-emerald-300" />
            </div>
            <div className="space-y-3">
              {launchChecklist.map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl bg-white/7 px-4 py-3">
                  <span className="flex items-center gap-3 text-sm text-slate-200">
                    <Icon name="check" className="text-emerald-300" /> {item}
                  </span>
                  <span className="text-xs font-bold text-emerald-200">OK</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {stats.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-cyan-200">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} prefix={metric.prefix} decimals={metric.decimals} />
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function StatsSection({ stats }: { stats: Metric[] }) {
  return (
    <section aria-label="Portfolio performance statistics" className="border-y border-slate-200 bg-white/60 py-8 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.05]"
          >
            <p className="text-3xl font-semibold text-slate-950 dark:text-white">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} decimals={stat.decimals} />
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function AchievementsSection({ metrics }: { metrics: Metric[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">Operational Proof</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
            Senior consulting signal: risk control, measurable operations, and clean handover.
          </h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Premium infrastructure work is not only technical execution. It is the ability to reduce business risk, communicate tradeoffs, document decisions, and leave systems easier to operate.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]"
            >
              <p className="text-3xl font-semibold text-cyan-700 dark:text-cyan-300">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} prefix={metric.prefix} decimals={metric.decimals} />
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection({
  timeline,
  certifications,
  highlights,
}: {
  timeline: TimelineItem[];
  certifications: string[];
  highlights: string[];
}) {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8">
      <SectionHeader
        eyebrow="About"
        title="A practical infrastructure partner for hiring teams and business owners."
        copy="Raj brings hands-on cloud support, Linux administration, DevOps automation, and production troubleshooting experience across service businesses, enterprise environments, and client-facing delivery."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
          <Icon name="star" className="mb-5 text-3xl text-cyan-600 dark:text-cyan-300" />
          <h3 className="text-2xl font-semibold">Professional Summary</h3>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            DevOps Engineer with 3.6 years of experience in AWS Cloud, CI/CD automation, Linux server administration, virtualization, web hosting, monitoring, backups, and scalable production deployments.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {certifications.map((item) => (
              <Pill key={item}>{item}</Pill>
            ))}
          </div>
        </motion.div>
        <div className="space-y-4">
          {timeline.map((item, index) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">{item.company}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">{item.period}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {highlights.map((item) => (
          <div key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
            <Icon name="check" className="mt-1 shrink-0 text-emerald-500" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TechnologySection({ technologies }: { technologies: Technology[] }) {
  return (
    <section id="tech" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Technology Showcase"
          title="Tools selected for dependable production operations."
          copy="The stack spans cloud infrastructure, Linux, CI/CD, containers, web servers, databases, ecommerce, and modern application delivery."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.025 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-1 hover:bg-white/[0.08]"
            >
              <Icon name={tech.icon} className={`mb-3 text-3xl ${tech.color}`} />
              <p className="text-sm font-semibold text-slate-100">{tech.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8">
      <SectionHeader
        eyebrow="Projects"
        title="Case studies built around business outcomes."
        copy="Each project is framed the way clients and hiring managers evaluate infrastructure work: problem, solution, technologies, and results."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.04 }}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-white/[0.05] dark:hover:shadow-black/25"
          >
            <div className="mb-5 aspect-[16/9] rounded-2xl border border-slate-200 bg-[linear-gradient(135deg,#0f172a,#0e7490_54%,#14b8a6)] p-4 dark:border-white/10">
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-sm">
                <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{project.tag}</span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">Screenshot Placeholder</p>
                  <h3 className="mt-1 text-xl font-semibold">{project.title}</h3>
                </div>
              </div>
            </div>
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <div className="rounded-2xl bg-cyan-50 px-4 py-2 text-right dark:bg-cyan-300/10">
                <p className="text-2xl font-bold text-cyan-700 dark:text-cyan-300">{project.metric}</p>
                <p className="max-w-24 text-[11px] font-semibold leading-4 text-slate-500 dark:text-slate-400">{project.metricLabel}</p>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <p><span className="font-bold text-slate-950 dark:text-white">Problem:</span> {project.problem}</p>
              <p><span className="font-bold text-slate-950 dark:text-white">Solution:</span> {project.solution}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/10">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Results</p>
              <ul className="space-y-2">
                {project.results.map((result) => (
                  <CheckListItem key={result} className="text-slate-600 dark:text-slate-300">{result}</CheckListItem>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="services" className="scroll-mt-24 bg-white/70 py-20 dark:bg-white/[0.03]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="Consulting services for businesses that need their systems to simply work."
          copy="From one-time deployments to ongoing infrastructure support, each service is designed around reliability, clarity, and measurable operational improvement."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 dark:border-white/10 dark:bg-white/[0.05]"
            >
              <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-cyan-50 text-xl text-cyan-700 dark:bg-cyan-300/10 dark:text-cyan-300">
                <Icon name={service.icon} />
              </div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{service.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection({ plans }: { plans: PricingPlan[] }) {
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8">
      <SectionHeader
        eyebrow="Pricing"
        title="Clear engagement options for urgent fixes, ongoing support, and DevOps buildouts."
        copy="Pricing is intentionally shown as placeholders so the website can convert inquiries today while leaving room for real package amounts once scope and positioning are finalized."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.article
            key={plan.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`rounded-3xl border p-6 shadow-sm transition hover:-translate-y-1 ${
              plan.featured
                ? "border-cyan-300 bg-slate-950 text-white shadow-xl shadow-cyan-950/20 dark:border-cyan-300 dark:bg-cyan-300 dark:text-slate-950"
                : "border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.05]"
            }`}
          >
            <div className="mb-5 flex items-center justify-between">
              <div className={`grid size-12 place-items-center rounded-2xl ${plan.featured ? "bg-white/10 dark:bg-slate-950/10" : "bg-cyan-50 text-cyan-700 dark:bg-cyan-300/10 dark:text-cyan-300"}`}>
                <Icon name="dollar" />
              </div>
              {plan.featured && <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-bold text-slate-950 dark:bg-slate-950 dark:text-cyan-200">Most useful</span>}
            </div>
            <h3 className="text-2xl font-semibold">{plan.name}</h3>
            <p className={`mt-2 text-3xl font-bold ${plan.featured ? "text-cyan-200 dark:text-slate-950" : "text-slate-950 dark:text-white"}`}>{plan.price}</p>
            <p className={`mt-3 text-sm leading-6 ${plan.featured ? "text-slate-200 dark:text-slate-700" : "text-slate-600 dark:text-slate-300"}`}>{plan.description}</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <CheckListItem key={feature} className={plan.featured ? "text-slate-100 dark:text-slate-800" : "text-slate-600 dark:text-slate-300"}>{feature}</CheckListItem>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
                plan.featured ? "bg-cyan-300 text-slate-950 dark:bg-slate-950 dark:text-white" : "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
              }`}
            >
              Discuss Scope <FiArrowRight aria-hidden="true" />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function DeliveryTimelineSection({ steps }: { steps: DeliveryStep[] }) {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Timeline"
          title="A delivery process built for production risk."
          copy="The workflow gives clients and hiring teams confidence that Raj can move from ambiguity to execution without losing operational discipline."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <motion.article
              key={item.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="relative rounded-3xl border border-white/10 bg-white/[0.05] p-6"
            >
              <span className="mb-8 inline-flex size-12 items-center justify-center rounded-2xl bg-cyan-300 text-sm font-black text-slate-950">{item.phase}</span>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeader
        eyebrow="Testimonials"
        title="Trust signals for high-stakes infrastructure conversations."
        copy="These testimonial placeholders are written in a realistic client voice and can be replaced with verified quotes as Raj collects approvals."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]"
          >
            <div className="mb-5 flex gap-1 text-amber-400" aria-label="Five star testimonial">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Icon key={starIndex} name="star" fill="currentColor" />
              ))}
            </div>
            <blockquote className="text-lg leading-8 text-slate-700 dark:text-slate-200">{`"${testimonial.quote}"`}</blockquote>
            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
              <p className="font-semibold">{testimonial.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="bg-white/70 py-20 dark:bg-white/[0.03]">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Questions clients and recruiters ask before starting."
          copy="Short, direct answers help visitors qualify the fit quickly and make the contact form feel lower-risk."
        />
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.details
              key={faq.question}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-cyan-300 dark:border-white/10 dark:bg-white/[0.05]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-950 dark:text-white">
                <span className="flex items-center gap-3">
                  <Icon name="help" className="shrink-0 text-cyan-600 dark:text-cyan-300" /> {faq.question}
                </span>
                <span className="text-xl text-slate-400 transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="blog" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8">
      <SectionHeader
        eyebrow="Blog"
        title="A knowledge hub for future cloud and deployment articles."
        copy="The layout is ready for practical posts that build trust with employers, founders, agencies, and technical clients."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
            <FiBookOpen aria-hidden="true" className="mb-8 text-2xl text-cyan-600 dark:text-cyan-300" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{post.category}</p>
            <h3 className="mt-3 text-xl font-semibold">{post.title}</h3>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{post.read}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ResumeSection({ skills }: { skills: string[] }) {
  return (
    <section id="resume" className="scroll-mt-24 bg-slate-950 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">Resume</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Cloud and DevOps resume built for serious technical screening.</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Download-ready structure for recruiters and clients, with concise proof across cloud infrastructure, Linux administration, CI/CD automation, virtualization, and server management.
          </p>
          <a
            href={`mailto:${contact.email}?subject=Resume%20Request%20-%20Raj%20Soni`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <Icon name="download" /> Request Resume PDF
          </a>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Raj Soni</h3>
              <p className="mt-1 text-slate-300">DevOps Engineer | Cloud Engineer | Linux Administrator</p>
            </div>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Open to Work</span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="mb-3 font-semibold">Core Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">{skill}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-3 font-semibold">Best Fit Roles</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {["DevOps Engineer", "Cloud Support Engineer", "Linux Administrator", "Infrastructure Consultant"].map((role) => (
                  <CheckListItem key={role} className="text-slate-300">{role}</CheckListItem>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">Contact</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Need a dependable cloud, server, or deployment partner?</h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Share the outcome you need: a migration, deployment, ecommerce launch, AWS cleanup, performance fix, or a full-time DevOps conversation.
          </p>
          <div className="mt-8 space-y-3">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/10 dark:bg-white/[0.05]">
              <Icon name="mail" className="text-cyan-600 dark:text-cyan-300" /> {contact.email}
            </a>
            <a href={`tel:${contact.phoneHref}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/10 dark:bg-white/[0.05]">
              <Icon name="phone" className="text-cyan-600 dark:text-cyan-300" /> {contact.phoneDisplay}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/10 dark:bg-white/[0.05]">
              <Icon name="linkedin" className="text-cyan-600 dark:text-cyan-300" /> LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/10 dark:bg-white/[0.05]">
              <Icon name="github" className="text-cyan-600 dark:text-cyan-300" /> GitHub
            </a>
          </div>
        </div>
        <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-white/[0.05] dark:shadow-black/20">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Name
              <input name="name" autoComplete="name" className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-white/10 dark:bg-white/5" placeholder="Your name" />
            </label>
            <label className="text-sm font-semibold">
              Email
              <input name="email" autoComplete="email" type="email" className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-white/10 dark:bg-white/5" placeholder="you@company.com" />
            </label>
          </div>
          <label className="mt-4 block text-sm font-semibold">
            Project Type
            <select name="projectType" className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-white/10 dark:bg-[#111c20]">
              <option>AWS setup or management</option>
              <option>Linux administration</option>
              <option>Website deployment</option>
              <option>Ecommerce development</option>
              <option>Migration or performance optimization</option>
              <option>DevOps job opportunity</option>
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Message
            <textarea name="message" className="mt-2 min-h-36 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 dark:border-white/10 dark:bg-white/5" placeholder="Tell me what needs to be deployed, migrated, fixed, or automated." />
          </label>
          <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:bg-cyan-300 dark:text-slate-950">
            Send Inquiry <Icon name="send" />
          </button>
        </form>
      </div>
    </section>
  );
}
