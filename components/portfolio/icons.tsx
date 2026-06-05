import type { IconType } from "react-icons";
import {
  FiActivity,
  FiBriefcase,
  FiCheckCircle,
  FiClock,
  FiCloud,
  FiCode,
  FiDollarSign,
  FiDownload,
  FiGithub,
  FiHelpCircle,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiSend,
  FiShield,
  FiStar,
  FiTerminal,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import {
  SiApache,
  SiDocker,
  SiGit,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiNginx,
  SiNodedotjs,
  SiPodman,
  SiReact,
  SiTerraform,
  SiVmware,
  SiWordpress,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import type { IconKey } from "@/data/portfolio";

export const iconMap: Record<IconKey, IconType> = {
  activity: FiActivity,
  apache: SiApache,
  aws: FaAws,
  briefcase: FiBriefcase,
  check: FiCheckCircle,
  clock: FiClock,
  cloud: FiCloud,
  code: FiCode,
  dollar: FiDollarSign,
  docker: SiDocker,
  download: FiDownload,
  git: SiGit,
  github: FiGithub,
  help: FiHelpCircle,
  jenkins: SiJenkins,
  kubernetes: SiKubernetes,
  layers: FiLayers,
  linkedin: FiLinkedin,
  linux: SiLinux,
  mail: FiMail,
  mariadb: SiMariadb,
  mongodb: SiMongodb,
  mysql: SiMysql,
  nginx: SiNginx,
  node: SiNodedotjs,
  phone: FiPhone,
  podman: SiPodman,
  react: SiReact,
  send: FiSend,
  shield: FiShield,
  star: FiStar,
  terminal: FiTerminal,
  terraform: SiTerraform,
  trending: FiTrendingUp,
  vmware: SiVmware,
  wordpress: SiWordpress,
  zap: FiZap,
};

export function Icon({
  name,
  className,
  fill,
  "aria-hidden": ariaHidden = true,
}: {
  name: IconKey;
  className?: string;
  fill?: string;
  "aria-hidden"?: boolean;
}) {
  const Component = iconMap[name];

  return <Component aria-hidden={ariaHidden} className={className} fill={fill} />;
}
