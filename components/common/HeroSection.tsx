"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import GithubIcon from "@/components/common/GithubIcon";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // Lenis가 활성화된 환경(데스크톱)에서는 Lenis로 이동해야 스크롤 보간이 충돌하지 않음
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function HeroSection() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState(false);

  // 스크롤 패럴랙스: framer-motion useScroll은 네이티브 scroll 이벤트를 따르므로
  // Lenis와 별도 동기화 없이도 함께 동작한다.
  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setParallax(!isTouch && !reducedMotion);
  }, []);

  return (
    <section ref={heroSectionRef} id="hero" className="relative flex flex-col min-h-[88vh] px-4">
      <motion.div
        style={parallax ? { y: contentY, opacity: contentOpacity } : undefined}
        className="flex-1 flex flex-col justify-center relative z-10 max-w-4xl mx-auto w-full"
      >
        {/* 첫 화면 글자는 JS(하이드레이션)를 기다리지 않는다. 이름은 바로 보이고,
            나머지는 CSS 애니메이션(.hero-in)으로 첫 페인트와 동시에 시작한다. */}
        <p className="text-muted-foreground text-lg mb-3">프론트엔드 개발자</p>
        <h1 className="text-6xl sm:text-8xl font-bold tracking-tight">공기훈</h1>

        <p
          className="hero-in mt-8 max-w-2xl text-xl sm:text-2xl leading-relaxed text-foreground/85"
          style={{ animationDelay: "60ms" }}
        >
          어린이집 교사, 농민, 자영업자가 매일 쓰는 화면을 만들었습니다. 느린 화면은 먼저 측정하고,
          원인을 찾아 고칩니다.
        </p>

        <div
          className="hero-in mt-10 flex items-center gap-3 flex-wrap"
          style={{ animationDelay: "120ms" }}
        >
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="px-6 py-3 rounded-lg bg-accent text-black font-semibold hover:bg-accent/90 transition-colors"
          >
            프로젝트 보기
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:border-foreground/40 transition-colors"
          >
            연락하기
          </button>
          <span aria-hidden className="mx-2 h-6 w-px bg-border" />
          <a
            href="https://github.com/a1rhun"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={22} />
          </a>
          <a
            href="mailto:gongja124@naver.com"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="이메일 보내기"
          >
            <Mail size={22} />
          </a>
        </div>

        <div id="nav-sentinel" aria-hidden="true" className="mt-10" />
      </motion.div>
    </section>
  );
}
