import Image from "next/image";
import ActivitiesSection from "@/components/common/ActivitiesSection";
import AnimatedSection from "@/components/common/AnimatedSection";
import CertificationsSection from "@/components/common/CertificationsSection";
import ContactSection from "@/components/common/ContactSection";
import { certifications } from "@/components/common/data/certificationsData";
import { education } from "@/components/common/data/educationData";
import { whatIDo } from "@/components/common/data/homeData";
import EducationSection from "@/components/common/EducationSection";
import HeroSection from "@/components/common/HeroSection";
import ProjectsSection from "@/components/common/ProjectsSection";
import SkillsSection from "@/components/common/SkillsSection";
import WhatIDoCard from "@/components/common/WhatIDoCard";
import { getActivities, getProjects } from "@/lib/notion";

export const revalidate = 3600;

export default async function Home() {
  const [projects, activities] = await Promise.all([getProjects(), getActivities()]);

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* ── About ─────────────────────────────────────────── */}
      <section id="about" className="py-24 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <AnimatedSection className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">소개</h2>
          </AnimatedSection>

          {/* Profile + Bio */}
          <AnimatedSection className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-12 mb-20 items-start">
            {/* Profile image */}
            <div className="flex flex-col items-center md:items-start">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-accent2/10 to-transparent blur-2xl pointer-events-none" />
                <div className="relative w-[200px] h-[240px] md:w-[240px] md:h-[300px] rounded-2xl overflow-hidden ring-1 ring-accent/25 shadow-xl shadow-black/40">
                  <Image
                    src="/profile.jpg"
                    alt="공기훈 프로필 사진"
                    fill
                    className="object-cover object-top"
                    sizes="(min-width: 768px) 240px, 200px"
                  />
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="flex flex-col gap-5">
              <div className="relative pl-5 border-l-2 border-accent/40">
                <p className="text-foreground/80 text-lg leading-[1.85]">
                  동국대학교 컴퓨터공학과에서 공부하며 프론트엔드를 만들고 있습니다. 2026년
                  상반기에는 인크로스에서 광고·미디어 웹 프로덕트를 Vue 3와 React로 개발했습니다.
                </p>
                <p className="text-foreground/80 text-lg leading-[1.85] mt-4">
                  티처포보스에서는 IR 시연을 앞두고 스크롤이 끊기는 문제를 맡아, 높이 캐싱과
                  레이아웃 평탄화로 해결했습니다. 화면이 느리면 감으로 고치기보다 먼저 재 보고
                  원인을 찾습니다.
                </p>
              </div>

              {/* 구직 중 칩 */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/25">
                  <span className="inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  구직 중
                </span>
              </div>

              {/* 학력 */}
              <EducationSection item={education} />

              {/* 자격증 */}
              <CertificationsSection items={certifications} />
            </div>
          </AnimatedSection>

          {/* What I Do */}
          <div>
            <AnimatedSection className="mb-10">
              <h3 className="text-3xl font-bold">이렇게 일합니다</h3>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
              {whatIDo.map((item, i) => (
                <WhatIDoCard key={item.title} {...item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects ──────────────────────────────────────── */}
      <ProjectsSection initialProjects={projects} />

      {/* ── Activities ────────────────────────────────────── */}
      <ActivitiesSection initialActivities={activities} />

      <SkillsSection />

      {/* ── Contact ───────────────────────────────────────── */}
      <ContactSection />
    </div>
  );
}
