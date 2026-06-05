import {
  achievementMetrics,
  blogPosts,
  certifications,
  deliveryTimeline,
  experienceTimeline,
  faqs,
  highlights,
  navItems,
  pricingPlans,
  projects,
  resumeSkills,
  services,
  stats,
  technologies,
  testimonials,
} from "@/data/portfolio";
import { SiteHeader } from "./site-header";
import {
  AboutSection,
  AchievementsSection,
  BlogSection,
  ContactSection,
  DeliveryTimelineSection,
  FaqSection,
  HeroSection,
  PricingSection,
  ProjectsSection,
  ResumeSection,
  ServicesSection,
  StatsSection,
  TechnologySection,
  TestimonialsSection,
} from "./sections";

export function PortfolioPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7faf9] text-slate-950 transition-colors duration-500 dark:bg-[#071013] dark:text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(20,184,166,0.20),transparent_26%),radial-gradient(circle_at_85%_8%,rgba(59,130,246,0.16),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.88),rgba(247,250,249,0.96))] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(20,184,166,0.16),transparent_24%),radial-gradient(circle_at_88%_6%,rgba(59,130,246,0.13),transparent_28%),linear-gradient(180deg,rgba(7,16,19,0.96),rgba(7,16,19,1))]" />
      <SiteHeader navItems={navItems} />
      <HeroSection stats={stats} />
      <StatsSection stats={stats} />
      <AchievementsSection metrics={achievementMetrics} />
      <AboutSection timeline={experienceTimeline} certifications={certifications} highlights={highlights} />
      <TechnologySection technologies={technologies} />
      <ProjectsSection projects={projects} />
      <ServicesSection services={services} />
      <PricingSection plans={pricingPlans} />
      <DeliveryTimelineSection steps={deliveryTimeline} />
      <TestimonialsSection testimonials={testimonials} />
      <FaqSection faqs={faqs} />
      <BlogSection posts={blogPosts} />
      <ResumeSection skills={resumeSkills} />
      <ContactSection />
      <footer className="border-t border-slate-200 px-5 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        <p>&copy; 2026 Raj Soni. Cloud, DevOps, Linux administration, and server management consulting.</p>
      </footer>
    </main>
  );
}
