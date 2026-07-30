import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiNuxt,
  SiPython,
  SiDjango,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMysql,
  SiTailwindcss,
  SiBootstrap,
  SiCypress,
  SiJest,
  SiSelenium,
  SiGithub,
  SiNodedotjs
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";

export const iconMap: Record<string, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  vue: SiVuedotjs,
  nuxt: SiNuxt,
  python: SiPython,
  django: SiDjango,
  nodejs:SiNodedotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  mysql: SiMysql,
  java: FaJava,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  cypress: SiCypress,
  jest: SiJest,
  selenium: SiSelenium,
  github: SiGithub,
};
