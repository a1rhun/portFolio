"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useIsTouchDevice } from "@/lib/hooks/useIsTouchDevice";

const navLinks = [
  { id: "about", label: "소개" },
  { id: "projects", label: "프로젝트" },
  { id: "activities", label: "경력" },
  { id: "skills", label: "기술" },
  { id: "contact", label: "연락" },
];

// fixed 요소의 backdrop-filter는 매 스크롤 프레임마다 재합성을 유발한다.
// blur 반경이 클수록 비용이 커지므로 데스크톱 16px, 모바일 14px로 제한하고
// brightness 보정은 제거한다.
const buildGlassStyle = (mobile: boolean): React.CSSProperties => ({
  // 청록 그라데이션·빛 번짐 대신 테마 색을 따르는 단색 바
  background: "color-mix(in srgb, var(--card) 88%, transparent)",
  backdropFilter: mobile ? "blur(14px)" : "blur(16px)",
  WebkitBackdropFilter: mobile ? "blur(14px)" : "blur(16px)",
  border: "1px solid var(--border)",
  boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
});

const buildMobileGlassStyle = (mobile: boolean): React.CSSProperties => ({
  background: "color-mix(in srgb, var(--card) 96%, transparent)",
  backdropFilter: mobile ? "blur(14px)" : "blur(16px)",
  WebkitBackdropFilter: mobile ? "blur(14px)" : "blur(16px)",
  border: "1px solid var(--border)",
  boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
});

const activePillStyle: React.CSSProperties = {
  background: "var(--muted)",
};

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isTouch = useIsTouchDevice() ?? false;
  const glassStyle = buildGlassStyle(isTouch);
  const mobileGlassStyle = buildMobileGlassStyle(isTouch);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const { id } of navLinks) {
      const el = document.getElementById(id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          } else {
            setActiveSection((prev) => (prev === id ? null : prev));
          }
        },
        { threshold: 0.03, rootMargin: "0px 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    }
    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* 메인 pill */}
      <div className="flex items-center gap-2 h-12 pl-6 pr-2 rounded-full" style={glassStyle}>
        <button
          type="button"
          onClick={scrollToTop}
          className="pr-3 shrink-0 text-sm font-bold tracking-[-0.025em] text-foreground"
          aria-label="맨 위로"
        >
          공기훈
        </button>

        {/* 데스크탑 링크 */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="relative px-4 py-2 rounded-full text-sm font-semibold tracking-[-0.025em] transition-colors duration-200 select-none"
              style={{
                color: activeSection === id ? "var(--foreground)" : "var(--muted-foreground)",
              }}
            >
              {/*
               * layoutId: 섹션 전환 시 glass pill이 버튼 사이를 물리적으로 이동
               * initial/exit: null ↔ 활성화 전환 시 fade (layoutId 없는 경우만 동작)
               */}
              <AnimatePresence>
                {activeSection === id && (
                  <motion.span
                    layoutId="activeNav"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      layout: { type: "spring", stiffness: 340, damping: 28 },
                      opacity: { duration: 0.18 },
                      x: { duration: 0.22, ease: "easeOut" },
                    }}
                    className="absolute inset-0 rounded-full"
                    style={activePillStyle}
                  />
                )}
              </AnimatePresence>
              {/* 활성 배경(absolute) 위에 글자가 오도록 relative 로 쌓는다 */}
              <span className="relative">{label}</span>
            </button>
          ))}
        </nav>

        {/* 다크모드 토글 */}
        {mounted && (
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity ml-1"
            style={{ color: "var(--muted-foreground)" }}
            aria-label="테마 전환"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        )}

        {/* 모바일 햄버거 */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-6 h-6 flex items-center justify-center hover:opacity-70 transition-opacity ml-1"
          style={{ color: "var(--muted-foreground)" }}
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* 모바일 드롭다운 */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="md:hidden absolute top-14 left-0 right-0 rounded-2xl p-2"
            style={mobileGlassStyle}
          >
            {navLinks.map(({ id, label }, i) => (
              <motion.button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-[-0.025em]"
                style={{
                  color: activeSection === id ? "var(--foreground)" : "var(--muted-foreground)",
                }}
              >
                <AnimatePresence>
                  {activeSection === id && (
                    <motion.span
                      layoutId="mobileActiveNav"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        layout: { type: "spring", stiffness: 340, damping: 28 },
                        opacity: { duration: 0.18 },
                      }}
                      className="absolute inset-0 rounded-xl"
                      style={{ background: "var(--muted)" }}
                    />
                  )}
                </AnimatePresence>
                <span className="relative">{label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
