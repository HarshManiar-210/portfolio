"use client";

import SocialMedia from "@/components/SocialMedia";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimateIn } from "@/components/animations/AnimateIn";
import { ExternalLink, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getPublishedBlogs, formatDate } from "@/lib/blogs";

export default function Home() {
  const [activeTab, setActiveTab] = useState<
    "projects" | "experience" | "tools" | "blog"
  >("projects");
  const [isExperienceExpanded, setIsExperienceExpanded] = useState(false);
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(false);
  const initialProjectCount = 2;
  const visibleProjects = isProjectsExpanded
    ? projects
    : projects.slice(0, initialProjectCount);
  const initialExperienceCount = 2;
  const visibleExperience = isExperienceExpanded
    ? experience
    : experience.slice(0, initialExperienceCount);

  return (
    <main className="text-zinc-900 dark:text-zinc-100 max-w-xl mx-auto px-4 py-4 mt-16">
      <AnimateIn variant="fadeUp">
        <section className="mb-12">
          <AnimateIn variant="fadeUp" delay={0.2}>
            <h1 className="text-xl font-medium tracking-tight mb-8 flex items-baseline justify-between">
              <span>Hey, I&apos;m Harsh</span>
              <ThemeToggle />
            </h1>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.4}>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mb-6">
              Software Engineer from Ahmedabad, Gujarat. Contact me below.
            </p>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.6}>
            <div className="flex items-center gap-5">
              <SocialMedia />
            </div>
          </AnimateIn>
        </section>
      </AnimateIn>

      {/* Tabs */}
      <div className="flex gap-6 mb-8 border-b border-zinc-200 dark:border-zinc-700">
        {[
          { key: "projects", label: "Projects" },
          { key: "experience", label: "Experience" },
          { key: "tools", label: "Tools" },
          { key: "blog", label: "Blog" },
        ].map((tab) => (
          <button
            key={tab.key}
            className={`relative pb-2 text-base font-medium transition-colors cursor-pointer
              ${activeTab === tab.key
                ? "text-zinc-900 dark:text-zinc-100"
                : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              }
            `}
            style={{ outline: "none" }}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute left-0 right-0 -bottom-[1px] mx-auto h-[3px] w-8 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 shadow-md" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "projects" && (
        <AnimateIn variant="fadeUp" delay={0.2}>
          <section className="mb-12">
            <AnimateIn variant="reveal" delay={0.2}>
              <h2 className="text-lg font-medium tracking-tight mb-4 inline-block">
                Projects
              </h2>
            </AnimateIn>
            <div className="space-y-8">
              <ul className="space-y-8">
                {visibleProjects.map((project, index) => {
                  const delay = 0.3 + index * 0.1;
                  return (
                    <AnimateIn key={index} variant="fadeLeft" delay={delay}>
                      <li className="group hover:translate-x-1 transition-all duration-300 ease-out">
                        <div className="flex items-baseline justify-between mb-1">
                          <h3 className="text-md font-medium">
                            {project.title}
                          </h3>
                          <div className="flex flex-row gap-2">
                            {project.github ? (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                              >
                                GitHub <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : null}
                            {project.link ? (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                              >
                                View <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : null}
                          </div>
                        </div>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="text-xs text-zinc-400 dark:text-zinc-500"
                            >
                              {tech}
                              {techIndex < project.technologies.length - 1
                                ? " /"
                                : ""}
                            </span>
                          ))}
                        </div>
                      </li>
                    </AnimateIn>
                  );
                })}
              </ul>
              {projects.length > initialProjectCount && (
                <button
                  onClick={() => setIsProjectsExpanded(!isProjectsExpanded)}
                  className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mx-auto mt-4"
                >
                  {isProjectsExpanded ? (
                    <>
                      Show Less <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Show More Projects <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </section>
        </AnimateIn>
      )}

      {activeTab === "experience" && (
        <AnimateIn variant="fadeUp" delay={0.2}>
          <section className="mb-12">
            <AnimateIn variant="reveal" delay={0.2}>
              <h2 className="text-lg font-medium tracking-tight mb-4 inline-block">
                Experience
              </h2>
            </AnimateIn>
            <div className="space-y-8">
              <ul className="space-y-8">
                {visibleExperience.map((job, index) => {
                  const delay =
                    0.5 +
                    (index < initialExperienceCount
                      ? index
                      : index - initialExperienceCount) *
                    0.1;
                  return (
                    <AnimateIn key={index} variant="fadeLeft" delay={delay}>
                      <li className="group hover:translate-x-1 transition-all duration-300 ease-out">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                          <h3 className="text-md font-medium">
                            {job.role} {job.role === "Freelance" ? "" : "at"}{" "}
                            {job.company}
                          </h3>
                          <span className="text-xs text-zinc-400 dark:text-zinc-500">
                            {job.period}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {job.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="text-xs text-zinc-400 dark:text-zinc-500"
                            >
                              {tech}
                              {techIndex < job.technologies.length - 1
                                ? " /"
                                : ""}
                            </span>
                          ))}
                        </div>
                      </li>
                    </AnimateIn>
                  );
                })}
              </ul>
              {experience.length > initialExperienceCount && (
                <button
                  onClick={() => setIsExperienceExpanded(!isExperienceExpanded)}
                  className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mx-auto"
                >
                  {isExperienceExpanded ? (
                    <>
                      Show Less <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Show More Experience <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </section>
        </AnimateIn>
      )}

      {activeTab === "tools" && (
        <AnimateIn variant="fadeUp" delay={0.2}>
          <section className="mb-12">
            <AnimateIn variant="reveal" delay={0.2}>
              <h2 className="text-lg font-medium tracking-tight mb-4 inline-block">
                Tools & Stack
              </h2>
            </AnimateIn>
            <div className="grid grid-cols-5 sm:grid-cols-7 gap-y-6 gap-x-4">
              {tools.map(({ logo, title }, index) => (
                <AnimateIn
                  key={index}
                  variant="scale"
                  delay={0.7 + index * 0.03}
                >
                  <div className="flex flex-col items-center group">
                    <div className="relative h-6 w-6 sm:h-8 sm:w-8 mb-3 transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1">
                      <Image
                        src={logo}
                        alt={`${title} logo`}
                        fill
                        className="object-contain drop-shadow-md"
                        loading="eager"
                      />
                    </div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 text-center whitespace-nowrap">
                      {title}
                    </span>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </section>
        </AnimateIn>
      )}

      {activeTab === "blog" && (
        <AnimateIn variant="fadeUp" delay={0.2}>
          <section className="mb-12">
            <AnimateIn variant="reveal" delay={0.2}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium tracking-tight inline-block">
                  Latest Blog Posts
                </h2>
                <Link
                  href="/blogs"
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  View All <BookOpen className="w-4 h-4" />
                </Link>
              </div>
            </AnimateIn>
            <div className="space-y-6">
              {getPublishedBlogs().slice(0, 3).map((post, index) => {
                const delay = 0.3 + index * 0.1;
                return (
                  <AnimateIn key={post.slug} variant="fadeLeft" delay={delay}>
                    <Link href={`/blogs/${post.slug}`}>
                      <article className="group hover:translate-x-1 transition-all duration-300 ease-out border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 hover:border-zinc-300 dark:hover:border-zinc-600">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                          <h3 className="text-md font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {post.title}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                            <span>{formatDate(post.date)}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                          {post.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 3).map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    </Link>
                  </AnimateIn>
                );
              })}
              {getPublishedBlogs().length === 0 && (
                <AnimateIn variant="fadeUp" delay={0.3}>
                  <div className="text-center py-8 border border-dashed border-zinc-300 dark:border-zinc-600 rounded-lg">
                    <BookOpen className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                      No blog posts yet. Coming soon!
                    </p>
                  </div>
                </AnimateIn>
              )}
            </div>
          </section>
        </AnimateIn>
      )}

      <AnimateIn variant="fadeUp" delay={0.8}>
        <footer className="pt-4 text-xs text-zinc-400 dark:text-zinc-500 flex justify-between items-center">
          <div>Harsh Maniar</div>
          <div>Built with Next.js</div>
        </footer>
      </AnimateIn>
    </main>
  );
}

const projects = [
  {
    title: "Nddb Digital Biodiversity Map",
    description: "Full-stack biodiversity mapping application",
    link: "https://biomap.nddb.coop/",
    // github: "",
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Leaflet.js",
      "PostgreSQL",
      "Express.js",
    ],
  },
  {
    title: "MoneyMap",
    description:
      "AI-powered personal finance dashboard with secure auth and automated receipt scanning.",
    link: "https://www.youtube.com/watch?v=1Q2LzLikLQ8",
    github: "https://github.com/HarshManiar-210/money_map",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
  },
  {
    title: "Store Management System",
    description:
      "Full-stack store management app with analytics dashboard, SKU & sales, and  planning.",
    link: "https://youtu.be/uR-Dp365ECo?si=7Zf60Tchk16Cj_LI",
    github: "https://github.com/HarshManiar-210/store_management",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
  },
  {
    title: "Portfolio Website",
    description:
      "A minimalist portfolio website showcasing projects and skills with a clean, responsive design.",
    link: "https://harshmaniar.vercel.app/",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
  },
];

const experience = [
  {
    role: "SDE I",
    company: "Ajmera Infotech",
    period: "May 2025 - Present",
    description:
      "Engineered key frontend features for Assetron, improving modularity and reusability with React and TypeScript. Implemented efficient state management with React Query to boost responsiveness",
    technologies: [
      "React.js",
      "TypeScript",
      "Redux",
      "React-query",
      "Material UI",
      "Postgres",
      "Cypress",
      "Cucumber",
      "Gherkin",
    ],
  },
  {
    role: "Freelance Developer",
    company: "Indasu Systems",
    period: "Jan 2025 - May 2025",
    description:
      "Delivering custom web solutions for diverse clients, specialising in GIS based platforms. Providing full-stack development services.",
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Postgres",
      "MongoDB",
      "Node.js",
      "Express.js",
      "Leaflet.js",
    ],
  },
  {
    role: "Software Developer",
    company: "Crest Data",
    period: "Nov 2023 - Dec 2024",
    description:
      "Migrated legacy Splunk dashboards from Vanilla JS to React, improving load times by 60%. Built fast, responsive UIs for ML-based tools, boosting site speed and overall user engagement.",
    technologies: [
      "Javascript(ES6+)",
      "HTML5",
      "CSS3",
      "React.js",
      "Redux",
      "Node.js",
      "Python",
      "PostgreSQL",
    ],
  },
];

const tools = [
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    title: "React",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    title: "NextJS",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/reactrouter/reactrouter-original.svg",
    title: "React Router",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    title: "HTML",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    title: "CSS",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    title: "Javascript",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    title: "Typescript",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    title: "NodeJS",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    title: "PostgreSQL",
  },

  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    title: "TailwindCSS",
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    title: "GIT",
  },
];
