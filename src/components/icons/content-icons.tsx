import {
  AmazonWebServicesIconSvg,
  AspDotNetCoreIconSvg,
  AstroIconSvg,
  CIconSvg,
  DockerIconSvg,
  GitIconSvg,
  GoIconSvg,
  MicrosoftAzureIconSvg,
  MySQLIconSvg,
  NextjsIconSvg,
  NodejsIconSvg,
  PostmanIconSvg,
  ReactIconSvg,
  SpringIconSvg,
  WordPressIconSvg,
} from "@/components/svg";
import { Circle, Code, Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const technologyIcons: Record<string, IconComponent> = {
  react: ReactIconSvg,
  mysql: MySQLIconSvg,
  astro: AstroIconSvg,
  spring: SpringIconSvg,
  docker: DockerIconSvg,
  csharp: CIconSvg,
  dotnet: AspDotNetCoreIconSvg,
  aws: AmazonWebServicesIconSvg,
  nextjs: NextjsIconSvg,
  go: GoIconSvg,
  nodejs: NodejsIconSvg,
  wordpress: WordPressIconSvg,
  azure: MicrosoftAzureIconSvg,
  git: GitIconSvg,
  postman: PostmanIconSvg,
};

const socialIcons: Record<string, IconComponent> = {
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  mail: Mail,
};

const categoryIcons: Record<string, IconComponent> = {
  code: Code,
};

export function getTechnologyIcon(iconKey: string): IconComponent {
  return technologyIcons[iconKey] || Circle;
}

export function getSocialIcon(iconKey: string): IconComponent {
  return socialIcons[iconKey] || Circle;
}

export function getCategoryIcon(iconKey?: string): IconComponent {
  return iconKey ? categoryIcons[iconKey] || Circle : Circle;
}
