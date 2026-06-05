export type IconKey =
  | "activity"
  | "aws"
  | "apache"
  | "briefcase"
  | "check"
  | "clock"
  | "cloud"
  | "code"
  | "dollar"
  | "docker"
  | "download"
  | "git"
  | "github"
  | "help"
  | "jenkins"
  | "kubernetes"
  | "layers"
  | "linkedin"
  | "linux"
  | "mail"
  | "mariadb"
  | "mongodb"
  | "mysql"
  | "nginx"
  | "node"
  | "phone"
  | "podman"
  | "react"
  | "send"
  | "shield"
  | "star"
  | "terminal"
  | "terraform"
  | "trending"
  | "vmware"
  | "wordpress"
  | "zap";

export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type Metric = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

export type Technology = {
  name: string;
  icon: IconKey;
  color: string;
};

export type Service = {
  title: string;
  icon: IconKey;
  copy: string;
};

export type Project = {
  title: string;
  tag: string;
  metric: string;
  metricLabel: string;
  problem: string;
  solution: string;
  technologies: string[];
  results: string[];
};

export type TimelineItem = {
  role: string;
  company: string;
  period: string;
  detail: string;
};

export type DeliveryStep = {
  phase: string;
  title: string;
  detail: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type BlogPost = {
  title: string;
  category: string;
  read: string;
};

export const contact = {
  email: "raj67231@gmail.com",
  phoneDisplay: "+91 98790 66497",
  phoneHref: "+919879066497",
  linkedin: "https://www.linkedin.com/in/raj-soni-72b23b110",
  github: "https://github.com/",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const stats: Metric[] = [
  { value: 3.6, suffix: "+", decimals: 1, label: "Years in cloud and infrastructure" },
  { value: 99.9, suffix: "%", decimals: 1, label: "Uptime target for managed systems" },
  { value: 60, suffix: "%", label: "Deployment time reduction delivered" },
  { value: 24, suffix: "/7", label: "Production incident mindset" },
];

export const achievementMetrics: Metric[] = [
  { value: 45, suffix: "+", label: "Servers, apps, and workloads supported across Linux and cloud environments" },
  { value: 30, suffix: "%", label: "Typical cost and resource cleanup opportunity found during cloud reviews" },
  { value: 15, suffix: "m", label: "Target incident triage response for managed critical production issues" },
  { value: 100, suffix: "%", label: "Migration plans include backup, rollback, DNS, SSL, and post-launch QA" },
];

export const heroProofs = [
  { icon: "shield", label: "Risk-first delivery" },
  { icon: "activity", label: "Monitoring mindset" },
  { icon: "clock", label: "Fast triage habits" },
] satisfies Array<{ icon: IconKey; label: string }>;

export const launchChecklist = ["Backups verified", "SSL and DNS ready", "Monitoring online", "Rollback plan documented"];

export const technologies: Technology[] = [
  { name: "AWS", icon: "aws", color: "text-[#ff9900]" },
  { name: "Linux", icon: "linux", color: "text-[#f5c542]" },
  { name: "Docker", icon: "docker", color: "text-[#2496ed]" },
  { name: "Podman", icon: "podman", color: "text-[#892ca0]" },
  { name: "Kubernetes", icon: "kubernetes", color: "text-[#326ce5]" },
  { name: "Jenkins", icon: "jenkins", color: "text-[#d24939]" },
  { name: "Terraform", icon: "terraform", color: "text-[#844fba]" },
  { name: "VMware", icon: "vmware", color: "text-[#607078]" },
  { name: "Nginx", icon: "nginx", color: "text-[#009639]" },
  { name: "Apache", icon: "apache", color: "text-[#d22128]" },
  { name: "Git", icon: "git", color: "text-[#f05032]" },
  { name: "Node.js", icon: "node", color: "text-[#339933]" },
  { name: "React", icon: "react", color: "text-[#38bdf8]" },
  { name: "WordPress", icon: "wordpress", color: "text-[#21759b]" },
  { name: "MySQL", icon: "mysql", color: "text-[#4479a1]" },
  { name: "MariaDB", icon: "mariadb", color: "text-[#003545]" },
  { name: "MongoDB", icon: "mongodb", color: "text-[#47a248]" },
];

export const services: Service[] = [
  { title: "AWS Setup & Management", icon: "cloud", copy: "Secure EC2, S3, Route 53, backup, monitoring, scaling, and cost-aware cloud operations." },
  { title: "Linux Administration", icon: "terminal", copy: "Hardening, patching, troubleshooting, web server management, database support, and incident response." },
  { title: "DevOps Automation", icon: "zap", copy: "Jenkins pipelines, Git workflows, container deployments, CI/CD cleanup, and release reliability." },
  { title: "Website Deployment", icon: "code", copy: "Production launches for Node.js, React, PHP, WordPress, Magento, and ecommerce stacks." },
  { title: "Ecommerce Development", icon: "briefcase", copy: "Store setup, hosting, performance tuning, payment-readiness checks, and operational support." },
  { title: "Performance Optimization", icon: "trending", copy: "Nginx tuning, caching, database optimization, monitoring, uptime improvement, and load readiness." },
  { title: "Website Migration", icon: "layers", copy: "Zero-drama server moves, DNS planning, backup validation, SSL, rollback plans, and post-migration QA." },
];

export const projects: Project[] = [
  {
    title: "Linux Server Migration",
    tag: "Infrastructure",
    metric: "99.9%",
    metricLabel: "target uptime after cutover",
    problem: "A production website needed to move away from an unstable legacy server without extended downtime.",
    solution: "Planned backups, replicated services, configured Nginx, validated DNS, hardened SSH, and created rollback checkpoints.",
    technologies: ["Linux", "Nginx", "MySQL", "SSL", "DNS"],
    results: ["Completed low-risk cutover planning", "Improved server stability", "Documented migration runbook"],
  },
  {
    title: "AWS Infrastructure Management",
    tag: "Cloud Ops",
    metric: "30%",
    metricLabel: "potential cleanup identified",
    problem: "Cloud resources lacked consistent monitoring, backup discipline, and operational visibility.",
    solution: "Organized EC2 workloads, implemented S3 backup flows, configured alerting, and improved access controls.",
    technologies: ["AWS EC2", "S3", "IAM", "CloudWatch", "Linux"],
    results: ["Better uptime posture", "Cleaner cloud operations", "Faster recovery process"],
  },
  {
    title: "Node.js Application Deployment",
    tag: "Deployment",
    metric: "2x",
    metricLabel: "faster release readiness",
    problem: "A Node.js service required a repeatable production deployment flow with safer releases.",
    solution: "Configured process management, reverse proxy, SSL, environment variables, logs, and deployment checks.",
    technologies: ["Node.js", "Nginx", "PM2", "Git", "Linux"],
    results: ["Repeatable releases", "Centralized logs", "Stable production launch"],
  },
  {
    title: "High Traffic Website Optimization",
    tag: "Performance",
    metric: "40%",
    metricLabel: "faster response target",
    problem: "A business-critical website slowed down during traffic spikes and created support pressure.",
    solution: "Tuned web server settings, reviewed database bottlenecks, improved caching, and added monitoring signals.",
    technologies: ["Nginx", "Apache", "MySQL", "New Relic", "Monit"],
    results: ["Faster response times", "Reduced incident noise", "Improved traffic resilience"],
  },
  {
    title: "Ecommerce Website Development",
    tag: "Commerce",
    metric: "3",
    metricLabel: "launch systems prepared",
    problem: "A client needed a reliable ecommerce presence that could be hosted, maintained, and improved over time.",
    solution: "Built deployment-ready ecommerce hosting, configured SSL, optimized server resources, and prepared maintenance workflows.",
    technologies: ["WordPress", "Magento", "PHP", "MariaDB", "LiteSpeed"],
    results: ["Launch-ready storefront", "Cleaner admin operations", "Improved customer experience"],
  },
  {
    title: "CI/CD Automation",
    tag: "DevOps",
    metric: "60%",
    metricLabel: "deployment time reduced",
    problem: "Manual deployments were slow, inconsistent, and risky for production teams.",
    solution: "Created Jenkins pipelines with source control integration, deployment stages, and clear rollback habits.",
    technologies: ["Jenkins", "Git", "Docker", "AWS", "Shell"],
    results: ["60% faster deployments", "Fewer manual errors", "More predictable releases"],
  },
];

export const experienceTimeline: TimelineItem[] = [
  { role: "DevOps Engineer", company: "Squad Technology", period: "Jan 2025 - Present", detail: "CI/CD pipelines, Linux server architecture, Docker and Podman workloads, web server administration, monitoring, backups, and production troubleshooting." },
  { role: "Senior Technical Engineer", company: "CI Infotech (ONGC)", period: "Mar 2024 - Jan 2025", detail: "VMware vSphere and ESXi administration, Linux and Windows servers, NAS and Veeam backup operations, SAP HANA support, and HA practices." },
  { role: "Cloud Support Engineer", company: "Xcaliber Infotech", period: "Jan 2023 - Feb 2024", detail: "AWS support, Linux maintenance, firewall support, Active Directory operations, and cloud troubleshooting." },
];

export const certifications = ["AWS Cloud Operations", "Linux Administration", "VMware Virtualization", "DevOps CI/CD", "Backup & Disaster Recovery"];

export const highlights = [
  "Designed deployment workflows for Node.js, React, PHP, and database-backed applications.",
  "Managed Nginx, Apache, LiteSpeed, MySQL, MariaDB, MongoDB, and production Linux hosts.",
  "Built practical backup and disaster recovery habits with S3, NAS, and Veeam.",
  "Supported business-critical outages with calm root-cause analysis and clear communication.",
];

export const deliveryTimeline: DeliveryStep[] = [
  { phase: "01", title: "Discovery & Risk Review", detail: "Audit goals, infrastructure, access, business risk, DNS, backups, deployment history, and failure points." },
  { phase: "02", title: "Architecture & Runbook", detail: "Define the target state, rollback plan, monitoring checklist, security baseline, and measurable success criteria." },
  { phase: "03", title: "Implementation", detail: "Execute migrations, deployments, CI/CD setup, web server tuning, cloud changes, and production validation." },
  { phase: "04", title: "Handover & Support", detail: "Deliver documentation, health checks, operational notes, performance findings, and support recommendations." },
];

export const pricingPlans: PricingPlan[] = [
  { name: "Launch Fix", price: "Project-based", description: "For one-time deployment, DNS, SSL, server, or migration tasks.", features: ["Scope and risk review", "Deployment or server fix", "Backup and rollback checks", "Post-launch validation"] },
  { name: "Cloud Ops Retainer", price: "Monthly placeholder", description: "For businesses that need ongoing AWS, Linux, monitoring, and deployment support.", features: ["Priority infrastructure support", "Monthly health report", "Backup and uptime checks", "Performance recommendations"], featured: true },
  { name: "DevOps Buildout", price: "Custom quote", description: "For teams that need CI/CD, containers, staging, production workflows, and documentation.", features: ["Pipeline architecture", "Container or server workflow", "Monitoring and logs", "Release runbook"] },
];

export const testimonials: Testimonial[] = [
  { quote: "Raj communicates infrastructure risk clearly and turns messy server work into an organized execution plan.", name: "Operations Manager", role: "Managed Hosting Client" },
  { quote: "The deployment process became calmer, faster, and easier to repeat after the CI/CD and server cleanup work.", name: "Engineering Lead", role: "Web Application Team" },
  { quote: "Strong ownership during production troubleshooting. He focuses on restoring service and documenting the fix.", name: "Technical Coordinator", role: "Enterprise Support Environment" },
];

export const faqs: Faq[] = [
  { question: "Can Raj handle both job opportunities and freelance consulting?", answer: "Yes. The portfolio is positioned for DevOps, cloud, and Linux administrator roles while also offering project-based and ongoing infrastructure consulting." },
  { question: "What information is needed before a migration or deployment?", answer: "Current hosting details, application stack, DNS provider, backup status, traffic sensitivity, access method, and the preferred launch window." },
  { question: "Are pricing numbers final?", answer: "The pricing section uses placeholders because infrastructure scope varies by risk, access, stack complexity, and urgency. It is ready for real packages when those are decided." },
  { question: "Can ecommerce and website projects include server management?", answer: "Yes. WordPress, Magento, PHP, database, SSL, performance, backups, and Linux hosting support can be combined into one operational package." },
];

export const blogPosts: BlogPost[] = [
  { title: "How to Plan a Low-Risk Server Migration", category: "Migration", read: "7 min read" },
  { title: "AWS Setup Checklist for Small Businesses", category: "AWS", read: "6 min read" },
  { title: "What Clients Should Know Before Website Deployment", category: "Deployment", read: "5 min read" },
];

export const resumeSkills = ["AWS", "Linux", "Docker", "Podman", "Jenkins", "Kubernetes", "Terraform", "Nginx", "Apache", "MySQL", "MongoDB", "Node.js", "React", "WordPress", "Magento"];
