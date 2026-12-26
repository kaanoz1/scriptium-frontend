import {
    RiNextjsFill,
    RiReactjsFill,
    RiTailwindCssFill,
} from "react-icons/ri";
import {
    SiTypescript,
    SiShadcnui,
    SiFramer,
    SiDotnet,
    SiSharp,
    SiPostgresql,
    SiDocker,
    SiEslint,
    SiAxios,
    SiSqlite,
    SiMobx,
    SiPrisma,
    SiRedis,
    SiOllama,
    SiScalar,
    SiApachelucene,
    SiRust,
} from "react-icons/si";
import {FaDiscord} from "react-icons/fa";
import React from "react";
import {LuBadgeCheck} from "react-icons/lu";
import {TbWorld} from "react-icons/tb";
import {SystemLanguage} from "@/locale/SystemLanguage";

export type Technology = {
    id: keyof SystemLanguage["Pages"]["About"]["Technologies"]["Items"];
    name: string;
    icon: React.ElementType;
    url: string;
    color: string;
};

export const TechnologiesUsed: Technology[] = [
    {
        id: "NextJs",
        name: "Next.js",
        icon: RiNextjsFill,
        url: "https://nextjs.org",
        color: "var(--foreground)",
    },
    {
        id: "React",
        name: "React",
        icon: RiReactjsFill,
        url: "https://react.dev",
        color: "#61DAFB",
    },
    {
        id: "TypeScript",
        name: "TypeScript",
        icon: SiTypescript,
        url: "https://www.typescriptlang.org",
        color: "#3178C6",
    },
    {
        id: "TailwindCss",
        name: "Tailwind CSS",
        icon: RiTailwindCssFill,
        url: "https://tailwindcss.com",
        color: "#06B6D4",
    },
    {
        id: "ShadcnUi",
        name: "Shadcn UI",
        icon: SiShadcnui,
        url: "https://ui.shadcn.com",
        color: "var(--foreground)",
    },
    {
        id: "FramerMotion",
        name: "Framer Motion",
        icon: SiFramer,
        url: "https://www.framer.com/motion",
        color: "#0055FF",
    },
    {
        id: "MobX",
        name: "MobX",
        icon: SiMobx,
        url: "https://mobx.js.org",
        color: "#FF9933",
    },
    {
        id: "NextIntl",
        name: "next-intl",
        icon: TbWorld,
        url: "https://next-intl-docs.vercel.app",
        color: "var(--foreground)",
    },
    {
        id: "DotNet",
        name: ".NET 10",
        icon: SiDotnet,
        url: "https://dotnet.microsoft.com",
        color: "#512BD4",
    },
    {
        id: "CSharp",
        name: "C#",
        icon: SiSharp,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
        color: "#239120",
    },
    {
        id: "PostgreSql",
        name: "PostgreSQL",
        icon: SiPostgresql,
        url: "https://www.postgresql.org",
        color: "#4169E1",
    },
    {
        id: "Sqlite",
        name: "SQLite",
        icon: SiSqlite,
        url: "https://www.sqlite.org",
        color: "#003B57",
    },
    {
        id: "Prisma",
        name: "Prisma",
        icon: SiPrisma,
        url: "https://www.prisma.io",
        color: "#2D3748",
    },
    {
        id: "Docker",
        name: "Docker",
        icon: SiDocker,
        url: "https://www.docker.com",
        color: "#2496ED",
    },
    {
        id: "Ollama",
        name: "Ollama",
        icon: SiOllama,
        url: "https://ollama.com",
        color: "var(--foreground)",
    },
    {
        id: "EsLint",
        name: "ESLint",
        icon: SiEslint,
        url: "https://eslint.org",
        color: "#4B32C3",
    },
    {
        id: "Redis",
        name: "Redis",
        icon: SiRedis,
        url: "https://redis.io",
        color: "#DC382D",
    },
    {
        id: "Axios",
        name: "Axios",
        icon: SiAxios,
        url: "https://axios-http.com",
        color: "#5A29E4",
    },
    {
        id: "FluentValidation",
        name: "FluentValidation",
        icon: LuBadgeCheck,
        url: "https://fluentvalidation.net",
        color: "#239120",
    },
    {
        id: "LuceneNet",
        name: "Lucene.NET",
        icon: SiApachelucene,
        url: "https://lucenenet.apache.org",
        color: "#D22128",
    },
    {
        id: "Scalar",
        name: "Scalar",
        icon: SiScalar,
        url: "https://scalar.com",
        color: "var(--foreground)",
    },
    {
        id: "Rust",
        name: "Rust",
        icon: SiRust,
        url: "https://www.rust-lang.org",
        color: "#CE422B",
    },
    {
        id: "Poise",
        name: "Poise",
        icon: FaDiscord,
        url: "https://github.com/serenity-rs/poise",
        color: "#5865F2",
    },
];