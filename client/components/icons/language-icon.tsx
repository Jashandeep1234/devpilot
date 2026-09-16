import React from "react";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiC,
  SiSharp,
  SiGo,
  SiRust,
  SiKotlin,
  SiSwift,
  SiPhp,
  SiRuby,
  SiHtml5,
  SiCss,
  SiReact,
  SiVuedotjs,
  SiDart,
  SiShell,
} from "react-icons/si";

type LanguageIconProps = {
  language: string | null;
  size?: number;
  className?: string;
};

export function getLanguageLabel(language: string | null): string {
  if (!language) return "Unknown";
  return language.charAt(0).toUpperCase() + language.slice(1);
}

export function LanguageIcon({
  language,
  size = 20,
  className = "",
}: LanguageIconProps) {
  if (!language) return null;
  const normalizedLanguage = language.toLowerCase().trim();

  const icons: Record<string, React.ReactNode> = {
    javascript: <SiJavascript size={size} className={className} />,
    js: <SiJavascript size={size} className={className} />,

    typescript: <SiTypescript size={size} className={className} />,
    ts: <SiTypescript size={size} className={className} />,

    python: <SiPython size={size} className={className} />,
    py: <SiPython size={size} className={className} />,

    "c++": <SiCplusplus size={size} className={className} />,
    cpp: <SiCplusplus size={size} className={className} />,

    c: <SiC size={size} className={className} />,

    "c#": <SiSharp size={size} className={className} />,
    csharp: <SiSharp size={size} className={className} />,

    go: <SiGo size={size} className={className} />,
    golang: <SiGo size={size} className={className} />,

    rust: <SiRust size={size} className={className} />,

    kotlin: <SiKotlin size={size} className={className} />,

    swift: <SiSwift size={size} className={className} />,

    php: <SiPhp size={size} className={className} />,

    ruby: <SiRuby size={size} className={className} />,

    html: <SiHtml5 size={size} className={className} />,

    css: <SiCss size={size} className={className} />,

    react: <SiReact size={size} className={className} />,

    vue: <SiVuedotjs size={size} className={className} />,

    dart: <SiDart size={size} className={className} />,

    shell: <SiShell size={size} className={className} />,
    bash: <SiShell size={size} className={className} />,
  };

  return (
    icons[normalizedLanguage] ?? (
      <span
        className={`inline-flex items-center justify-center font-mono text-sm ${className}`}
        style={{ width: size, height: size }}
      >
        {language.charAt(0).toUpperCase()}
      </span>
    )
  );
}