"use client";

import { AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import type { ProjectCardData } from "./data/projectsData";
import { projects as staticProjects } from "./data/projectsData";
import GithubIcon from "./GithubIcon";
import ProjectModal from "./ProjectModal";
import TagIcon from "./TagIcon";

// 대표 프로젝트는 Notion 의 Featured 체크로 고른다. 많아도 4개까지만 자세히 보여 준다.
const MAX_FEATURED = 4;

interface Props {
  initialProjects?: ProjectCardData[];
}

function FeaturedProject({ data, index }: { data: ProjectCardData; index: number }) {
  const meta = [
    { label: "기간", value: data.period },
    { label: "역할", value: data.role },
    {
      label: "구성",
      value: data.team ? `${data.type} · ${data.team}명` : data.type,
    },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <AnimatedSection className="grid gap-10 py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
      <div>
        <p className="font-mono text-sm text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-3 text-3xl font-bold leading-tight tracking-tight">{data.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-foreground/80">{data.description}</p>

        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
          {meta.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {(data.github || data.demo) && (
          <div className="mt-6 flex gap-2">
            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm hover:border-foreground/40 transition-colors"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
            )}
            {data.demo && (
              <a
                href={data.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm hover:border-foreground/40 transition-colors"
              >
                <ExternalLink size={16} />
                서비스 보기
              </a>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-7">
        {data.detail && (
          <p className="text-base leading-[1.85] text-foreground/80">{data.detail}</p>
        )}

        {data.points && data.points.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold">한 일</h4>
            <ul className="mt-3 flex flex-col gap-3">
              {data.points.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed text-foreground/80">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <h4 className="text-sm font-semibold">사용 기술</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.tags.map((tag) => (
              <TagIcon key={tag} name={tag} size="md" />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function ProjectsSection({ initialProjects }: Props) {
  const projects = initialProjects ?? staticProjects;
  const [selected, setSelected] = useState<ProjectCardData | null>(null);

  const flagged = projects.filter((p) => p.featured).slice(0, MAX_FEATURED);
  const featured = flagged.length > 0 ? flagged : projects.slice(0, 2);
  const rest = projects.filter((p) => !featured.includes(p));

  return (
    <section id="projects" className="py-24 px-4 relative z-10">
      <div className="max-w-5xl mx-auto w-full">
        <AnimatedSection>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">프로젝트</h2>
          <p className="text-muted-foreground mt-3 text-lg">
            주로 만든 {featured.length}가지를 자세히 적고, 나머지는 아래에 모았습니다.
          </p>
        </AnimatedSection>

        <ol className="mt-6 divide-y divide-border">
          {featured.map((project, i) => (
            <li key={project.title}>
              <FeaturedProject data={project} index={i} />
            </li>
          ))}
        </ol>

        {rest.length > 0 && (
          <AnimatedSection className="mt-16">
            <h3 className="text-xl font-bold">그 밖의 프로젝트</h3>
            <ul className="mt-4 border-t border-border">
              {rest.map((project) => (
                <li key={project.title} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 px-1 py-5 text-left transition-colors hover:bg-muted/40 md:grid-cols-[10rem_1fr_10rem_auto]"
                  >
                    <span className="order-2 col-span-2 font-mono text-sm text-muted-foreground md:order-none md:col-span-1">
                      {project.period}
                    </span>
                    <span>
                      <span className="font-semibold">{project.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {project.description}
                      </span>
                    </span>
                    <span className="hidden text-sm text-muted-foreground md:block">
                      {project.role}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      size={18}
                      className="text-muted-foreground transition-colors group-hover:text-foreground"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        )}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal data={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
