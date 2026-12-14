"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { useIsTouchDevice } from "@/lib/hooks/useIsTouchDevice";
import type { Level, Skill } from "@/types/skill";

// blur 원 대신 radial-gradient로 번짐 표현 (blur-3xl 반경만큼 크기 확장)
const GLOW_SIZE = 352;

const levelStyles: Record<Level, string> = {
  주력: "bg-accent/10 text-accent border border-accent/25",
  실무: "bg-accent2/10 text-accent2 border border-accent2/25",
  학습: "bg-muted text-muted-foreground border border-border",
};

function SkillIcon({ icon, name }: { icon?: string; name: string }) {
  const [errored, setErrored] = useState(false);

  if (icon && !errored) {
    return (
      // biome-ignore lint/performance/noImgElement: decorative icon, never LCP candidate
      <img
        src={icon}
        alt={`${name} logo`}
        width={20}
        height={20}
        className="w-5 h-5 object-contain"
        onError={() => setErrored(true)}
      />
    );
  }

  return <span className="text-accent font-bold text-sm font-mono">{name[0]}</span>;
}

function ProjectRow({ title }: { title: string }) {
  const [rowHovered, setRowHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => e.stopPropagation()}
      onMouseEnter={() => setRowHovered(true)}
      onMouseLeave={() => setRowHovered(false)}
      className="group flex items-center justify-between px-3 py-2 rounded-lg border border-transparent hover:border-accent/20 hover:bg-accent/5 transition-colors duration-200 w-full text-left"
    >
      <span
        className={`text-xs font-medium transition-colors duration-200 ${rowHovered ? "text-accent" : "text-foreground/70"}`}
      >
        {title}
      </span>
      <motion.div
        animate={{ x: rowHovered ? 3 : 0, y: rowHovered ? -3 : 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`transition-colors duration-200 ${rowHovered ? "text-accent" : "text-muted-foreground/40"}`}
      >
        <ArrowUpRight size={12} />
      </motion.div>
    </button>
  );
}

export default function SkillCard({
  name,
  description,
  level,
  icon,
  index = 0,
}: Skill & { index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const isTouch = useIsTouchDevice();

  // Tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 400,
    damping: 40,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 400,
    damping: 40,
  });

  // Glow (px, transform 전용)
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);

  // 터치 디바이스에서는 mouseMove가 발생하지 않으므로 핸들러를 등록하지 않음
  // (motionValue 자체는 spring 구독만 발생하나 transform 비용 줄임)
  const handleMouseMove = isTouch
    ? undefined
    : (e: React.MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
        glowX.set(e.clientX - rect.left - GLOW_SIZE / 2);
        glowY.set(e.clientY - rect.top - GLOW_SIZE / 2);
      };

  const handleMouseLeave = isTouch
    ? undefined
    : () => {
        mouseX.set(0);
        mouseY.set(0);
        setHovered(false);
      };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: "800px" }}
    >
      <motion.button
        type="button"
        aria-expanded={open}
        style={isTouch ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={isTouch ? undefined : () => setHovered(true)}
        onClick={() => setOpen(true)}
        className="relative glass rounded-xl p-5 flex flex-col gap-3 overflow-hidden cursor-pointer text-left w-full min-h-[172px]"
      >
        {/* Glow follow — 데스크톱 전용. left/top 대신 transform으로만 이동 */}
        {!isTouch && (
          <motion.div
            className={`absolute left-0 top-0 rounded-full pointer-events-none transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
            style={{
              x: glowX,
              y: glowY,
              width: GLOW_SIZE,
              height: GLOW_SIZE,
              background:
                "radial-gradient(circle closest-side, color-mix(in srgb, var(--accent) 15%, transparent), transparent)",
            }}
          />
        )}

        {/* 상시 노출 + 아이콘, 호버 시 accent 색상 */}
        {!open && (
          <div
            className={`absolute bottom-5 right-5 z-10 transition-colors duration-200 ${hovered ? "text-accent" : "text-muted-foreground/40"}`}
          >
            <Plus size={14} />
          </div>
        )}

        {/* 카드 앞면 */}
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
              <SkillIcon icon={icon} name={name} />
            </div>
            <span className="font-semibold text-sm">{name}</span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-mono shrink-0 ${levelStyles[level]}`}
          >
            {level}
          </span>
        </div>

        <p className="relative text-xs text-muted-foreground leading-relaxed">{description}</p>

        {/* 클릭 시 프로젝트 패널 */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 rounded-xl flex flex-col gap-3 p-5"
              style={{
                backgroundColor: "color-mix(in srgb, var(--card) 95%, transparent)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs text-accent uppercase tracking-widest">
                  관련 프로젝트
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(false);
                  }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                {["프로젝트 A", "프로젝트 B"].map((title) => (
                  <ProjectRow key={title} title={title} />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-auto">프로젝트 섹션 업데이트 예정</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
