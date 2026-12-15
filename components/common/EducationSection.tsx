import type { EducationItem } from "@/types/education";

interface Props {
  item: EducationItem;
}

export default function EducationSection({ item }: Props) {
  const { school, major, period, status, gpa, credits } = item;

  return (
    <div>
      <p className="text-sm font-semibold text-muted-foreground mb-3">학력</p>
      <div className="inline-flex flex-col gap-2 px-3.5 py-2.5 rounded-xl border bg-accent/5 border-accent/20">
        <div>
          <p className="text-sm font-semibold leading-tight">
            {school} {major}
          </p>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">
            {period}
            {status && ` (${status})`}
          </p>
        </div>

        {(gpa || credits) && (
          <div className="flex flex-wrap gap-1.5">
            {gpa && (
              <span className="px-2 py-0.5 rounded-md text-xs font-mono bg-accent/10 text-accent border border-accent/25">
                학점 {gpa.score.toFixed(2)} / {gpa.max}
              </span>
            )}
            {credits && (
              <span className="px-2 py-0.5 rounded-md text-xs font-mono bg-accent2/10 text-accent2 border border-accent2/25">
                이수 {credits}학점
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
